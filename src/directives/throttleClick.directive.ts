import type { Directive, DirectiveBinding } from "vue";
import {throttleTimeFactory} from "../utils/yoUtils";


export type ThrottleTimeParams={
    time: number;
    handler: (e:Event)=>void
}

export const ThrottleClickDirective:Directive= {
    mounted(el:HTMLElement, binding: DirectiveBinding<ThrottleTimeParams>) {
        let {time=300,handler}= binding.value;
        const throttleTime = throttleTimeFactory(time);
        el.addEventListener("click",e=>{
            throttleTime(()=>{
                handler(e)
            })
        })
    }
}