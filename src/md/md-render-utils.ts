import {h} from "vue";
import {htmlSpecialCharDecode} from "../utils/htmlChar";
import {mdLogger} from "./md-logger";
import {mdImgMaxHeightPc, mdImgMaxWidthPc, screenMobileWidth, screenPadWidth} from "./md-env";



export const MdRenderInjectKey:Symbol=Symbol("MdRenderInjectKey");

const replaceBreakImgRegExp=/!\[.[^\)]*$/

export const replaceBreakImgText=(content:string):string=>{
    return content.replace(replaceBreakImgRegExp,"");
}

const blockEls=["h1","h2","h3","h4","h5","h6","p","li","blockquote","pre","table","think"];
const containerEls=["ul","ol","div","section","article"];
const isBlockEl=(i:any)=>i && i.tag && blockEls.includes(i.tag);
const hasChildrenEl=(i:any)=>i && Array.isArray(i.content) && i.content.length;

const blockElMark=(i:any)=>{
    i.attrs=i.attrs||{};
    i.attrs.class = i.attrs.class ? `${i.attrs.class} yo-md-mark-block` : "yo-md-mark-block";
}

// 从后往前找最后一个块级元素；容器(ul/ol/div)先往里找，找不到再用容器本身
const findLastBlock=(list:any[]):any=>{
    for(let i=list.length-1;i>=0;i--){
        const item=list[i];
        if(!item || typeof item==='string') continue;
        if(isBlockEl(item)) return item;
        if(hasChildrenEl(item)){
            const found=findLastBlock(item.content);
            if(found) return found;
            if(containerEls.includes(item.tag)) return item;
        }
    }
    return null;
}

// 标记最后一个块级元素，流式输出时用于播放末块动画
export const markTheLastBlockEl=(htmlObj:any[]):void=>{
    const target=findLastBlock(htmlObj||[]);
    if(target) blockElMark(target);
}

export const imgNatureProportion=(el:HTMLImageElement)=>{
    const proportion= Math.round(el.naturalWidth/el.naturalHeight*100)/100;
    mdLogger.info("calc image proportion:",proportion);
}

export const getMaxSizeByScreen=()=>{
    const screenWidth = window.innerWidth;
    if(screenWidth>screenMobileWidth){
        return mdImgMaxWidthPc;
    }else{
        return
    }

}

export const calcImgStyleByProportion=(widthNature:number,heightNature:number,parentWidth:number):{width:number,height:number}=>{
    const screenWidth= parentWidth;
    let imgMaxWidth= screenWidth > screenPadWidth? mdImgMaxWidthPc:
        screenWidth > screenMobileWidth? screenWidth * .75 : screenWidth *.85;
    let proportion= widthNature/heightNature;
    imgMaxWidth= imgMaxWidth > widthNature? widthNature: imgMaxWidth;
    return {
        width: Math.round(imgMaxWidth),
        height: Math.round(imgMaxWidth/proportion)
    }

}
