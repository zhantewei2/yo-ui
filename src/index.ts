import type { App, Plugin } from 'vue'
import { useComponents } from './components'

export { default as YoBtn } from './components/btn.vue'
export { default as YoInput } from './components/input.vue'
export { default as YoCheckbox } from './components/checkbox.vue'
export { default as YoDropdown } from './components/dropdown.vue'
export { default as YoSelect } from './components/select.vue'
export { default as YoSelectCascader } from './components/selectCascader.vue'
export type { YoSelectCascaderOption } from './components/selectCascader.vue'
export { default as YoOption } from './components/option.vue'
export { default as YoTable } from './components/tables/table.vue'
export { default as YoTableColumn } from './components/tables/tableColumn.vue'
export { default as YoTableRow } from './components/tables/tableRow.vue'
export type { YoTableFixed, YoTableRowData } from './components/tables/tableContext'
export { default as YoModal } from './components/modal.vue'
export { default as YoToast } from './components/toast.vue'
export { default as YoSnack } from './components/snack/snack.vue'
export { default as YoImg } from './components/Img.vue'
export { default as YoRippleRadio } from './components/rippleRadio.vue'
export { default as YoConfirm } from './components/yoConfirm.vue'
export { default as YoCard } from './components/card.vue'
export { default as YoCardHeader } from './components/cardHeader.vue'
export { default as YoSwitch } from './components/new/switch.vue'
export { default as YoTag } from './components/new/tag.vue'
export { default as YoBadge } from './components/new/badge.vue'
export { default as YoDivider } from './components/new/divider.vue'
export { default as YoLoading } from './components/new/loading.vue'
export { default as YoEmpty } from './components/new/empty.vue'
export { default as YoAvatar } from './components/new/avatar.vue'
export { default as YoDrawer } from './components/new/drawer.vue'
export { default as YoTabBtns } from './components/new/tabBtns.vue'
export type { YoTabBtnsSize } from './components/new/tabBtns.vue'
export { default as YoTabBtn } from './components/new/tabBtn.vue'
export * from './components/yo-icon'

export { yoGlobal } from './global'

export { RippleDirective as vRipple } from './directives/ripple.directive'
export { TooltipDirective as vTooltip } from './directives/tooltip.directive'
export { ThrottleClickDirective as vThrottleClick } from './directives/throttleClick.directive'

export * from './utils'

export { default as MdRender } from './md/md-render.vue'

export { Swiper, horizontalTouch, verticalTouch } from './touch'

const install = (app: App) => {
  useComponents(app)
}

export const YoUI: Plugin = { install }
export default YoUI
