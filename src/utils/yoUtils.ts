function copyFallback(text: string) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
}

let _isMobile=null;

export const IsMobile=()=> {
  if(_isMobile!==null) return _isMobile;
  return _isMobile = "ontouchstart" in window ||
  window.matchMedia ? window.matchMedia("(pointer: coarse)").matches : false;
}

export const copyTextToClipboard=async(text:string)=>{
  if(navigator.clipboard){
    await navigator.clipboard.writeText(text);
  }else{
    copyFallback(text);
  }
}


export const debounceTimeFactory=(timer:number=150,immediate=false)=>{
  let timeout:any;
  let dirty=false;

  return (cb:()=>void)=>{
    if(immediate && !dirty){
      dirty=true;
      cb();
      return;
    }

    if(timeout){
      clearTimeout(timeout);
    }
    timeout=setTimeout(()=>{
      clearTimeout(timeout);
      timeout=null;
      cb();
    },timer);
  }
}


export const throttleTimeFactory=(timer:number=300)=>{
  let timeout:any;
  return (cb:()=>void)=>{
    if(timeout)return;
    cb();
    timeout=setTimeout(()=>{
      timeout=null;
    },timer);
  }
}