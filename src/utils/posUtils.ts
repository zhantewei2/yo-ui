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
        top= btnRect.top - containerHeight;
        left= btnRect.left + (btnRect.width - containerWidth)/2;
        top-=distance;
    }else if(pos==="left"){
        left= btnRect.left - containerWidth;
        top= btnRect.top + (btnRect.height - containerHeight)/2;
        left-=distance;
    }else if(pos === "bottom"){
        top= btnRect.bottom;
        left= btnRect.left + (btnRect.width - containerWidth)/2;
        top+=distance;
    }else if(pos ==="right"){
        left= btnRect.right;
        top= btnRect.top + (btnRect.height -containerHeight)/2;
        left+=distance;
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

    if(top!=null && top<0) top=0;
    if(bottom!=null && bottom> screenH) bottom= screenH;
    if(top!=null && top + containerHeight > screenH) top= screenH - containerHeight;
    if(bottom!=null && bottom - containerHeight < 0) bottom = 0 + containerHeight;
    if(left!=null && left<0) left= 0;
    if(left!=null && left + containerWidth > screenW) left= screenW - containerWidth;
    if(right!=null && right>screenW) right=screenW;
    if(right!=null && right - containerWidth <0) right = 0 +containerWidth;

    return {top,left,right,bottom};
}

export const assignStyle=(container:any,posRect:PosRect)=>{
    for(let [key,value] of Object.entries(posRect)){
        if(value!=undefined){
            container.style[key]= value+"px";
        }
    }
}