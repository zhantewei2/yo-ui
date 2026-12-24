export type Pos="top" | "left" |"right"| "bottom"
export type PosRect={
    top: number|undefined,
    left: number|undefined,
    right: number|undefined,
    bottom: number|undefined
}

export type AssignPos={
    x?:number;
    y?:number;
}


export const decideTransformOrigin=(pos:Pos,container:HTMLElement,assignPos?:AssignPos):string=>{
    const w=container.offsetWidth;
    const h=container.offsetHeight;
    let x:number=0,y:number=0;
    if(pos=="top"){
        x=w/2;
        y=h;
    }else if(pos=="bottom"){
        x=w/2;
        y=0;
    }else if(pos=="right"){
        x=0;
        y=h/2;
    }else if(pos=="left"){
        x=w;
        y=h/2;
    }

    if(assignPos){
        if(assignPos.x)x-=assignPos.x;
        if(assignPos.y)y-=assignPos.y;
    }
    return `${x}px ${y}px`;
}


export const decideRect=(btn:HTMLElement,container:HTMLElement,pos:Pos, assignPos?: AssignPos,distance:number=4):PosRect=>{
    const containerWidth= container.offsetWidth;
    const containerHeight= container.offsetHeight;
    const screenW=document.documentElement.clientWidth;
    const screenH=document.documentElement.clientHeight;
    const btnRect=btn.getBoundingClientRect();
    let top,left,right,bottom;
    if(pos==="top"){
        top= btnRect.top - containerHeight - distance;
        left= btnRect.left + (btnRect.width - containerWidth)/2;
        if(top < 0) top = btnRect.bottom + distance;
    }else if(pos==="left"){
        left= btnRect.left - containerWidth - distance;
        top= btnRect.top + (btnRect.height - containerHeight)/2;
        if(left < 0) left = btnRect.right + distance;
    }else if(pos === "bottom"){
        top= btnRect.bottom + distance;
        left= btnRect.left + (btnRect.width - containerWidth)/2;
        if(top + containerHeight > screenH) top = btnRect.top - containerHeight - distance;
    }else if(pos ==="right"){
        left= btnRect.right + distance;
        top= btnRect.top + (btnRect.height -containerHeight)/2;
        if(left + containerWidth > screenW) left = btnRect.left - containerWidth - distance;
    }
    if(assignPos!=null){
        if(assignPos.x){
            if(right!=null) right+=assignPos.x;
            if(left!=null) left+=assignPos.x;
        }
        if(assignPos.y){
            if(top!=null)top+=assignPos.y;
            if(bottom!=null) bottom+=assignPos.y;
        }
    }

    if(top!=null) top = Math.max(0, Math.min(top, Math.max(0, screenH - containerHeight)));
    if(left!=null) left = Math.max(0, Math.min(left, Math.max(0, screenW - containerWidth)));

    return {top,left,right,bottom};
}

export const assignStyle=(container:any,posRect:PosRect)=>{
    for(let [key,value] of Object.entries(posRect)){
        if(value!=undefined){
            container.style[key]= value+"px";
        }
    }
}