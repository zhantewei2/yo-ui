import {horizontalTouch} from "./hammer.js";

export type SwipeChild={
    el:HTMLElement;
    left: number;
    right:number;
    matchLeft: number;
    indexLeft:number;
    preventAnimate?:boolean
    vwWidth?:number;
}

export type SwipeBoundChild={
    el: HTMLElement;
    preventAnimate?:boolean;
    vwWidth?:number; //使用vw作为单位时，需指定宽度
}

export type SwiperParams={
    onIndexChange?:(index:number)=>void;
    onScrollChange?: (pos:number)=> void;
    containerVwWidth?: number;
}

export const isNotCollapsed=()=>
    !window.getSelection()?.isCollapsed;

export class SwiperAnimate{
    loading:boolean=false;
    end:boolean=false;
    forceStop:boolean=false;
    startTime:number;
    duration: number;
    scrollDistance: number;
    scrollStart:number;

    handleCb: (scrollPos:number)=>void;
    boundCb(cb:(scrollPos:number)=>void){
        this.handleCb=cb;
    }
    scrollTo(currentPos:number,targetPos:number,duration: number,cb?:(scrollPos:number)=>void){
        this.startTime=performance.now();
        this.duration=duration;
        this.scrollDistance=targetPos-currentPos;
        this.scrollStart= currentPos;
        if(cb)this.handleCb=cb;
        this.loading=true;
        requestAnimationFrame(time=>this.scrollAn(time));
    }

    scrollAn(curerntTime:number){
        if(this.forceStop) {
            this.loading=false;
            this.end=true;
            return;
        }
        const progress= Math.min((curerntTime - this.startTime)/this.duration ,1);
        const scrollPos= this.scrollStart + this.scrollDistance * this.easeInOutQuad(progress);
        this.handleCb(scrollPos);
        if(progress<1){
            requestAnimationFrame(time=>this.scrollAn(time));
        }else{
            this.loading=false;
            this.end=true;
        }
    }
    stop(){
        this.forceStop=true;
    }

    easeInOutQuad(t:number){
        return t < 0.5
            ? 2 * t * t
            : -1 + (4 - 2 * t) * t;
    }
}

/**
 * @example
 *  const swiper=new Swiper({
 *
 *      onIndexChange(index:number){
 *          当index改变时触发
 *      }
 *  });
 *  swiper.boundContainer(containerEl);
 *  swiper.boundChildren([
 *      {el:aa},
 *      {el:bb}
 *  ]);
 *
 *  swiper.toIndex(1);   直接跳转不触发滚动
 *  swiper.scrollToIndex(2); 滚动至
 *
 *
 *  布局
 *  <main>
 *      <div></div>
 *      <div></div>
 *  </main>
 */

export class Swiper{
    criticalMoment=60;
    baseDuration:number=250;
    children:SwipeChild[];
    childrenMs:SwipeBoundChild[];
    minLeft:number=0;
    maxRight:number=0;
    container:HTMLElement;
    previousX:number=0;
    x:number=0;
    swiperAnimate:SwiperAnimate;
    activeIndex: number;
    /**
     * 使用vw为计算单位时，保证child的宽度指定，并也使用vw;
     */
    containerVwWidth?:number;
    containerResizeObserver?:ResizeObserver;
    useVw:boolean=false;
    containerPxWidth:number;
    transformUnit:"vw"|"px"="px";
    isPreventScroll:boolean=false;
    onIndexChange?: (index:number)=>void;
    onScrollChange?: (pos:number)=>void;


    constructor(params:SwiperParams) {
        this.onIndexChange=params.onIndexChange;
        this.onScrollChange=params.onScrollChange;
        this.containerVwWidth=params.containerVwWidth;
        if(this.containerVwWidth) {
            this.transformUnit="vw";
            this.useVw=true;
        }
    }
    //进入mobile模式下，初始化滚动.
    initAndShouldScroll(){
        this.x=0;
        console.log("initAndShouldScroll")
        this.isPreventScroll=false;
    }
    preventScroll(){
        this.isPreventScroll=true;
    }
    //离开mobile模式下， 停用滚动, 并复原滚动位置
    clearAndPreventScroll(){
        this.scroll(0);
        this.isPreventScroll=true;
    }

    watchContainerResize(){
        if(!ResizeObserver)return;

        if(this.containerResizeObserver) this.containerResizeObserver.disconnect();
        this.containerResizeObserver=new ResizeObserver((entries)=>{
            for(let entry of entries){
                this.containerPxWidth=entry.contentRect.width;
            }
        });
        this.containerResizeObserver.observe(this.container);
    }

    calcPosVw(posPx:number){
        return this.useVw? (posPx/ this.containerPxWidth)*this.containerVwWidth: posPx;
    }

    calcChildren(){
        let left:number=0;
        let width:number=0;
        this.containerPxWidth = this.container.clientWidth;
        let containerWidth:number= this.useVw? this.containerVwWidth : this.containerPxWidth;
        let containerWidthHalf=containerWidth/2;
        //当使用vw作为单位，监控container大小变化，重计算container width.px
        if(this.useVw) this.watchContainerResize();
        this.children=this.childrenMs.map(({el:child,preventAnimate,vwWidth})=>{
            width=vwWidth || child.offsetWidth;
            return {
                el: child,
                left: left,
                matchLeft: left - containerWidthHalf,
                indexLeft: left + width/2 - containerWidthHalf,
                right: left+=width,
                preventAnimate,
                vwWidth
            }
        });
        this.minLeft= 0 - (left-containerWidth);
        this.minLeft= this.minLeft>0? 0: this.minLeft;
        this.maxRight=0;
    }
    boundChildren(children:SwipeBoundChild[]){
        this.childrenMs=children;
        if(this.container)this.calcChildren();

    }
    scroll(pos:number,forbidTransition?:boolean){
        pos=pos> this.maxRight? this.maxRight :pos;
        pos=pos< this.minLeft? this.minLeft : pos;
        if(pos===this.x) return;

        this.x=pos;
        this.children.forEach(childRef=>{
            if(forbidTransition) {
                childRef.el.style.transition= 'unset';
            }
            if(!childRef.preventAnimate) childRef.el.style.transform=`translate3d(${pos}${this.transformUnit},0,0)`;
        });
        this.onScrollChange && this.onScrollChange(pos);
        this.watchScrollPosAndChangeIndex(pos);

        if(forbidTransition){
            setTimeout(()=>{
                this.children.forEach(childRef=>childRef.el.style.transition= '');
            })
        }
    }
    boundContainer(container:HTMLElement){
        this.container=container;
        horizontalTouch({
            element: container,
            moment: true,
            forbidPointFine: true,
            begin:(opts)=>{
                if(this.swiperAnimate?.loading) this.swiperAnimate.stop();
            },
            move:(opts)=>{
                // if(isNotCollapsed()) return;
                if(this.isPreventScroll) return;
                this.scroll(this.previousX+ (this.calcPosVw(opts.disX)));
            },
            end:opts=>{
                if(this.isPreventScroll) return;
                // if(isNotCollapsed()) return;

                this.previousX=this.x;
                if(opts.momentSpeed && Math.abs(opts.momentSpeed) > this.criticalMoment ){
                    this.momentChildPos(opts.momentSpeed<0);
                }else{
                    this.resetChildPos();
                }
            }
        });
        if(this.childrenMs) this.calcChildren();
    }

    momentChildPos(backward:boolean){
        if(backward){
            if(this.activeIndex >= this.children.length-1){

                this.scrollToIndex(this.activeIndex);
            }else{
                this.scrollToIndex(this.activeIndex+1);
            }
        }else{
            if(this.activeIndex <= 0){
                this.scrollToIndex(0);
            }else{
                this.scrollToIndex(this.activeIndex-1);
            }
        }
    }

    // after children init.
    toIndex(index:number,scroll?:number,restorePreventScroll?:boolean){
        if(restorePreventScroll) this.isPreventScroll=false;
        if(scroll){
            this.scrollToIndex(index);
        }else{
            const pos=-this.children[index].indexLeft;
            this.previousX=pos;
            this.scroll(pos,true);
        }
    }

    scrollToIndex(index:number){
        const child=this.children[index];
        const targetPos=-child.indexLeft;
        if(targetPos=== this.x) return;
        this.anScrollTo(targetPos,child.right-child.left);
    }

    anScrollTo(targetPos:number,blockWidth?:number){
        this.createSwiperAnimate();
        // const duration=blockWidth?Math.abs(this.x-targetPos)/blockWidth * this.baseDuration: this.baseDuration;
        // console.log("duration",duration);
        this.swiperAnimate.scrollTo(this.x,targetPos,this.baseDuration);
    }
    resetChildPos(){
        const x=this.x;
        let activeIndex=0,index=0;
        for(let child of this.children){
            if(x>=child.matchLeft) break;
            activeIndex+=index;
            index++;
        }
        const activeChild=this.children[activeIndex];
        const targetPos=-activeChild.indexLeft;
        if(targetPos===x) return;
        this.anScrollTo(targetPos,activeChild.right-activeChild.left);
    }

    createSwiperAnimate(){
        if(this.swiperAnimate?.loading) this.swiperAnimate.stop();
        this.swiperAnimate=new SwiperAnimate();
        this.swiperAnimate.boundCb((pos)=>{
            this.previousX=pos;
            this.scroll(pos);
            this.watchScrollPosAndChangeIndex(pos);
        })
    }

    watchScrollPosAndChangeIndex(pos:number){
        let activeIndex=0,index=0;
        for(let child of this.children){
            if(pos>=child.matchLeft) break;
            activeIndex=index;
            index++;
        }
        if(this.activeIndex!==activeIndex) this.changeActiveIndex(activeIndex);
    }
    changeActiveIndex(index:number){
        this.activeIndex=index;
        this.onIndexChange && this.onIndexChange(index);
    }
}
