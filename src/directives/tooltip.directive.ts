import type {Directive,DirectiveBinding} from "vue";
import {decideTransformOrigin,assignStyle, type Pos, decideRect} from "../utils/posUtils";
import {AnimateUtil,elAnimateTarget,isDisabled,elBindingValueKey} from "../utils/AnimateUtils";
import {IsMobile} from "../utils/yoUtils";

export type TooltipParams={
  pos?:Pos, // default top
  message: string;
  onlyPc?: boolean; //default true;
}

export type TooltipDirectiveType=Directive &{
  el:any;
};

const getBindingValue=(binding:DirectiveBinding<TooltipParams>):{
  pos: Pos;
  message: string;
  onlyPc: boolean;
}=>{
  return {
    pos: binding.value.pos || "top",
    message: binding.value.message,
    onlyPc: binding.value.onlyPc===undefined || true
  }
}

const createTooltip=(message:string):HTMLDivElement=>{
  const div=document.createElement("div");
  div.className="yo-tooltip";
  div.innerHTML=message;
  return div;
}


export const TooltipDirective:TooltipDirectiveType = {
  el:null,
  updated(el:any,binding:any){
    el[elBindingValueKey] = binding.value;
  },
  mounted(el:HTMLElement & any, binding:DirectiveBinding<TooltipParams>){
    const animateUtil=el[elAnimateTarget]= new AnimateUtil("yo-tooltip");

    let div:HTMLElement;
    animateUtil.onAnimateEnd=(enter:boolean)=>{
      if(!enter){
        div.parentElement && div.parentElement.removeChild(div);
        div.style.top="";
        div.style.left="";
      }
    }
    el.addEventListener("mouseenter",()=>{
      if(isDisabled(el))return;
      const value0= getBindingValue(binding);
      const valueUpdated= el[elBindingValueKey];
      if(valueUpdated) Object.assign(value0,valueUpdated);
      const {pos,message,onlyPc} =value0;
      if(onlyPc && IsMobile()) return;

      if(!div){
        div=createTooltip(message);
      }else{
        div.innerHTML=message;
      }
      animateUtil.boundEl(div);
      animateUtil.startEnter();
      document.body.appendChild(div);
      const transformOrigin=decideTransformOrigin(pos,el);
      const posRect= decideRect(el,div,pos);
      div.style.transformOrigin=transformOrigin;
      assignStyle(div,posRect);
    });
    el.addEventListener("mouseleave",()=>{
      animateUtil.startLeave();
    })


  },
  unmounted(el:HTMLElement & any){
    const animateUtil=el[elAnimateTarget];
    animateUtil && animateUtil.destroy();
    if(animateUtil?.el?.parentElement){
      animateUtil.el.parentElement.removeChild(animateUtil.el);
    }
  }

}