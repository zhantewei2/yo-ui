<script lang="ts">
import {h, type VNode} from "vue";
import {MdRenderInjectKey, markTheLastBlockEl, replaceBreakImgText} from "./md-render-utils.js";
import {marked} from "marked";
import {parser} from "posthtml-parser";
import {htmlObjsToVNode} from "./md-render.js";



export default {
  provide(){
    return {
      [MdRenderInjectKey]: {
        collectionImgInfo: []
      }
    }
  },
  props: {
    md: String,
    chatting:Boolean,
    think:Boolean
  },

  setup(props){
    let preChatting:boolean=false;
    return ()=>{
      if(props.chatting && !preChatting) preChatting=true;
      if(!props.md) return h("div","");
      const md= replaceBreakImgText(props.md);
      const htmlObj= parser(marked.parse(md) as string)

      // 流式输出时标记最后一个块级元素，用于播放末块淡入动画
      if(props.chatting) markTheLastBlockEl(htmlObj);
      let vNodes=htmlObjsToVNode(htmlObj,preChatting||props.chatting);

      return h("div",{
        class: ["voyo-md",props.think?'render-think':'']
      },[
        vNodes
      ]);
    }
  }
}

</script>

<style lang="scss" scoped>

</style>
