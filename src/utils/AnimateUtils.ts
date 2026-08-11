export const elAnimateTarget="YO_ANIMATE_UTIL";
export const elBindingValueKey="YO_EL_BINDING_VALUE_KEY";
export const defaultTimer=1000;

export const isDisabled=(el:HTMLElement):boolean=>{
  const disabled=el.getAttribute("disabled");
  return !!disabled || disabled==='';
}
const durationConvert=(duration:string):number=>{
  if(!duration)return defaultTimer;
  duration=duration.trim();
  if(duration.endsWith("ms")) return Number(duration.replace("ms",""));
  if(duration.endsWith("s")) return Number(duration.replace("s","")) *1000;
  return defaultTimer;
}
export const getTimerByEl=(el:HTMLElement):number=>{
  const transitionDuration=window.getComputedStyle(el).getPropertyValue("transition-duration");
  return durationConvert(transitionDuration);
}
export class AnimateUtil{
  anName:string;
  anEnterActiveName:string;
  anEnterFromName: string;
  anLeaveActiveName:string;
  anLeaveToName:string;

  enterLoading:boolean;
  leaveLoading:boolean;
  onAnimateEnd?:(enter:boolean)=>void;
  el:HTMLElement;
  isEnter:boolean=false;
  defaultTimer:number=300;

  enterTimer:number;
  leaveTimer:number;

  boundedName="yo-animate-bounded";
  timerout:any;
  resolveAnName(anName:string){
    this.anName=anName;
    this.anEnterActiveName=`${anName}-enter-active`;
    this.anEnterFromName=`${anName}-enter-from`;
    this.anLeaveToName=`${anName}-leave-to`;
    this.anLeaveActiveName=`${anName}-leave-active`;
  }
  constructor(anName:string) {
    this.resolveAnName(anName);
  }
  boundEl(el:any){
    if(el[this.boundedName])return;
    this.el=el;
  }


  clearTimeout(){
    if(this.timerout){
      clearTimeout(this.timerout);
      this.timerout=undefined;
    }
  }

  transitionEnd=()=>{
    if(!this.enterLoading&&!this.leaveLoading)return;
    let isEnter=this.enterLoading;
    this.enterLoading=this.leaveLoading=false;
    this.clearTimeout();
    this.el.removeEventListener("transitionend",this.transitionEnd);
    this.el.removeEventListener("transitioncancel",this.transitionCancel);
    this.el.classList.remove(this.anEnterActiveName);
    this.el.classList.remove(this.anLeaveActiveName);
    this.onAnimateEnd&&this.onAnimateEnd(isEnter);
    this.el.classList.remove(this.anLeaveToName);
  }
  transitionCancel=()=>{
    if(this.leaveLoading||this.enterLoading) return;
    this.transitionEnd();
  }
  listenTransition(timer:number){

    this.timerout=setTimeout(()=>{
      this.timerout=null;
      this.transitionEnd();
    },timer)
    this.el.addEventListener("transitionend",this.transitionEnd);
    this.el.addEventListener("transitioncancel",this.transitionCancel);

  }
  destroy(){
    this.clearBefore();
  }
  clearBefore(){
    if(this.enterLoading){
      this.enterLoading=false;
      this.el.classList.remove(this.anEnterActiveName);
    }
    if(this.leaveLoading){
      this.leaveLoading=false;
      this.el.classList.remove(this.anLeaveActiveName);
      this.el.classList.remove(this.anLeaveToName);
    }
    this.clearTimeout();
    this.el && this.el.removeEventListener("transitionend", this.transitionEnd);
    this.el && this.el.removeEventListener("transitioncancel",this.transitionEnd);
  }
  startEnter(timer?:number){
    this.clearBefore();
    this.enterLoading=true;
    this.el.classList.add(this.anEnterFromName);
    this.el.classList.add(this.anEnterActiveName);
    this.isEnter=true;
    setTimeout(()=>{
      this.el.classList.remove(this.anEnterFromName);
      timer=timer||getTimerByEl(this.el);
      this.listenTransition(timer);
    })
  }

  startLeave(timer?:number){
    if(!this.isEnter)return;
    this.clearBefore();
    this.isEnter=false;
    this.leaveLoading=true;
    this.el.classList.add(this.anLeaveActiveName);
    setTimeout(()=>{
      this.el.classList.add(this.anLeaveToName);
      timer=timer||getTimerByEl(this.el);
      this.listenTransition(timer);
    })
  }
}