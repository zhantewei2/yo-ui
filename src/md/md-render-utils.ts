import {h} from "vue";
import {htmlSpecialCharDecode} from "../utils/htmlChar";
import {mdLogger} from "./md-logger";
import {mdImgMaxHeightPc, mdImgMaxWidthPc, screenMobileWidth, screenPadWidth} from "./md-env";



export const MdRenderInjectKey:Symbol=Symbol("MdRenderInjectKey");

const replaceBreakImgRegExp=/!\[.[^\)]*$/

export const replaceBreakImgText=(content:string):string=>{
    return content.replace(replaceBreakImgRegExp,"");
}

const blockEls=["h1","h2","h3","h4","h5","li","ul","div","p","code","block","ul","ol","think"];
const isBlockEl=(i:any)=>i && i.tag && blockEls.includes(i.tag);
const hasChildrenEl=(i:any)=>i && i.content && i.content.length;

const blockElMark=(i:any)=>{
    i.attrs=i.attrs||{};
    i.attrs.class="yo-md-mark-block";
}
export const markTheLastBlockEl=(htmlObj:any[],preBlockEl?:any):void=>{
    const len=htmlObj?.length;
    if(!len) return;
    let lastItem;
    let blockEl;
    for(let i=len-1;i>=0;i--) {
        lastItem = htmlObj[i];
        blockEl=isBlockEl(lastItem)?lastItem:null;
        if(hasChildrenEl(lastItem)){

            markTheLastBlockEl(lastItem.content,blockEl||preBlockEl);
            return;
        }
        if(blockEl) {
            if(i>0){
                const preItem=htmlObj[i-1];
                if(isBlockEl(preItem)) preBlockEl= preItem;
            }
            break;
        }
    }
    blockEl=blockEl||preBlockEl;
    if(blockEl){
        blockElMark(blockEl)
        // if(preBlockEl&&preBlockEl!=blockEl) {
        //     blockElMark(preBlockEl);
        // }
    }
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
