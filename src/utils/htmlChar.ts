export const charDict:{[key:string]:string}={
    "&quot;": `"`,
    "&lt;": "<",
    "&gt;": ">",
    "&amp;": "&",
    "&reg;": "®",
    "&trade；": "™",
    "&ensp;": " ",
    "&emsp;":" ",
    "&nbsp;":" ",
    "&ge;": "≤",
    "&frasl;": "←",
    "&#39;": "'"
}



const reg=new RegExp(Object.keys(charDict).join("|"),"g");
export const htmlSpecialCharDecode=(content:string):string=>{
    return content.replace(reg,val=>{
        return charDict[val] || "";
    });
}