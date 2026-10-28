import { reactive } from 'vue'
import emptyImg from './assets/empty.svg?raw'
import errorImg from './assets/error.svg?raw'

// 全局可配置资源：使用方可在安装后直接修改 yoGlobal.emptyImg / errorImg
// 值可以是 SVG 源码字符串（内联渲染，颜色随主题变量变化）或图片 URL（<img> 渲染）
export const yoGlobal = reactive({
  emptyImg,
  errorImg,
})
