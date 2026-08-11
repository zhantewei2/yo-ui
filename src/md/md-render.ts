import {htmlSpecialCharDecode} from "../utils/htmlChar";
import {h,type VNode,Fragment} from "vue";
import MdImg from "./md-img.vue";


export const createImgVNode=(i:any)=>{
    return h(MdImg,{
        widthNature: i.attrs?.width? Number(i.attrs.width):0,
        heightNature: i.attrs?.height? Number(i.attrs.height):0,
        src: i.attrs?.src
    })
}
// export const createImgVNode=(i:any)=>{
//     return h("div",{
//         class:[""],
//         onVnodeMounted:(e:any)=>{
//             const div:HTMLElement=e.el;
//             const img=div.children[0];
//             img.addEventListener("error",()=> {
//                 img.classList.add("_failImg");
//                 img.setAttribute("src","fail_img.svg");
//                 img.setAttribute("title",i.attrs?.src);
//             })
//         },
//     },h("img",
//       {
//           ...(i.attrs||{})
//       }))
// }

export const sliceSpanVNode=(text:string):string|VNode=>{

    text=text.trim();
    if(!text)return text;
    const fragmentChildren=[];
    const maxIndex=text.length-1;
    let index=0;
    let chunk="";
    let chunkLength=0;
    for (let i of text){
        chunk+=i;
        chunkLength++;
        if(chunkLength>=4 || index>=maxIndex){
            fragmentChildren.push(h("span",chunk));
            chunk="";
            chunkLength=0;
        }
        index++;
    }
    return h(Fragment,fragmentChildren);
}

export const htmlObjsToVNode=(list:any[],sliceSpan?:boolean):Array<string|VNode>|undefined =>{
    if(!list)return undefined;
    return list.map((i:any)=>{
        if(!i || typeof i == "string") {
            const text=htmlSpecialCharDecode(i);
            return text;
            // return sliceSpan? sliceSpanVNode(text): text;
        }
        if(i.tag == "img"){
            return createImgVNode(i);
        }else{
            //移除<li>后接<p>
            if(i.tag==="li" && i.content?.length && i.content[0].tag==="p"){
                return h(Fragment,htmlObjsToVNode(i.content,sliceSpan));
            }
            return h(i.tag,i.attrs, htmlObjsToVNode(i.content,sliceSpan));
        }
    });
}
