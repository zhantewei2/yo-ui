import {h, type VNode} from "vue";
import {parser} from "posthtml-parser";
import {htmlSpecialCharDecode} from "./htmlChar";



export const createImgVNode=(i:any)=>{
    return h("div",{
        class:[""],
        onVnodeMounted:(e:any)=>{
            const div:HTMLElement=e.el;
            const img=div.children[0];
            img.addEventListener("error",()=> {
                img.classList.add("_failImg");
                img.setAttribute("src","fail_img.svg");
                img.setAttribute("title",i.attrs?.src);
            })
        },
    },h("img",
        {
            ...(i.attrs||{})
        }))
}

const htmlObjsToVNode=(list:any[]):any=>{
    if(!list)return undefined;
    return list.map((i:any)=>{
        if(!i || typeof i == "string") return htmlSpecialCharDecode(i);
        if(i.tag == "img"){
            return createImgVNode(i);
        }else{
            return h(i.tag,i.attrs, htmlObjsToVNode(i.content));
        }
    });
}

export const yoRender=(props:any)=>{
    if(!props.html)return null;
    return h("article",{
        class:"yo-article-render voyo-md",
        onError:(e)=>{
            console.log("error",e);
        }
    },htmlObjsToVNode(parser(props.html)));
}