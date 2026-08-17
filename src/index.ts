import type { App, Plugin } from 'vue'
import { useComponents, mountGlobalHosts } from './components'

export { default as YoBtn } from './components/btn.vue'
export { default as YoInput } from './components/input.vue'
export { default as YoCheckbox } from './components/checkbox.vue'
export { default as YoDropdown } from './components/dropdown.vue'
export { default as YoModal } from './components/modal.vue'
export { default as YoToast } from './components/toast.vue'
export { default as YoSnack } from './components/snack/snack.vue'
export { default as YoImg } from './components/Img.vue'
export { default as YoRippleRadio } from './components/rippleRadio.vue'
export { default as YoConfirm } from './components/yoConfirm.vue'
export { default as YoGlobalHosts } from './components/YoGlobalHosts.vue'

export { RippleDirective as vRipple } from './directives/ripple.directive'
export { TooltipDirective as vTooltip } from './directives/tooltip.directive'
export { ThrottleClickDirective as vThrottleClick } from './directives/throttleClick.directive'

export { snack, toast, yoConfirm, toastSuccess } from './utils'
export type { SnackParams, SnackType, ConfirmParams, ColorType } from './utils'

export { default as MdRender } from './md/md-render.vue'

export { Swiper, horizontalTouch, verticalTouch } from './touch'

const install = (app: App) => {
  useComponents(app)
  mountGlobalHosts(app)
}

export const YoUI: Plugin = { install }
export default YoUI