const isWechat = typeof navigator !== "undefined" && /micromessenger/i.test(navigator.userAgent);

type ScrollController={
    end:()=>void, running: boolean, stop: boolean
}

export class ScrollAn{
    easeInOutQuad(t:number){
        return t < 0.5
            ? 2 * t * t
            : -1 + (4 - 2 * t) * t;
    }


    scrollStart:number=0;
    scrollTarget:number=0;
    scrollDistance:number=0;
    scrollStartTime:number=0;
    duration:number=250;
    scrollContainer:HTMLElement;
    scrollController?: ScrollController;
    preventTouch:boolean=false;
    container:HTMLElement;
    bindContainer(el:HTMLElement){
        if(el===this.container) return;
        this.container=el;
        el.addEventListener("touchStart",(e:any)=>{
            if(this.preventTouch) e.preventDefault();
        },{capture:true})
    }
    scrollToLeftTop(el:HTMLElement,behavior:"smooth"|"instant"){
        console.log("ISWechat",isWechat);
        if(!isWechat){
            el.scrollIntoView({behavior, inline:"start",block: "start"})
        }else{
            const parent=el.parentElement as HTMLElement;
            this.scrollContainer=parent;
            this.scrollStart=parent.scrollLeft;
            this.scrollTarget=el.offsetLeft;
            this.scrollDistance=this.scrollTarget-this.scrollStart;

            if(behavior==="instant") {
                parent.scrollTo({left: this.scrollTarget});
            }else{
                this.scrollStartTime=performance.now();
                this.scrollStartDisabled();
                if(this.scrollController && this.scrollController.running){
                    this.scrollController.stop=true;
                }
                this.scrollController={
                    end: ()=>{
                      console.log("animate transition end for wechat");
                      this.scrollEndRestore();
                    },
                    running: true,
                    stop: false
                }
                requestAnimationFrame((time)=>this.animateScrollLeft(time,this.scrollController as any));
            }
        }
    }
    scrollStartDisabled(){
        this.scrollContainer.style.scrollSnapType="none";
        this.preventTouch=true;
    }
    scrollEndRestore(){
        this.scrollContainer.style.scrollSnapType="";
        this.preventTouch=false;
    }

    animateScrollLeft(currentTime:number,control:ScrollController){
        if(control.stop){
            control.running=false;
            return;
        }
        const elapsed= currentTime - this.scrollStartTime;
        const progress = Math.min(elapsed/this.duration,1);
        const scrollLeft= this.scrollStart + this.scrollDistance * this.easeInOutQuad(progress);
        this.scrollContainer.scrollTo({
            left: scrollLeft
        });
        if(progress<1){
            requestAnimationFrame(time=>this.animateScrollLeft(time,control));
        }else{
            control.end();
        }
    }
}

performance.now();