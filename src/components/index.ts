import type { App } from 'vue'
import btn from './btn.vue'
import input from './input.vue'
import Snack from './snack/snack.vue'
import Toast from './toast.vue'
import Modal from './modal.vue'
import Img from './Img.vue'
import RippleRadio from './rippleRadio.vue'
import CheckBox from './checkbox.vue'
import Dropdown from './dropdown.vue'
import Select from './select.vue'
import SelectCascader from './selectCascader.vue'
import Option from './option.vue'
import Table from './tables/table.vue'
import TableColumn from './tables/tableColumn.vue'
import TableRow from './tables/tableRow.vue'
import YoConfirm from './yoConfirm.vue'
import Card from './card.vue'
import CardHeader from './cardHeader.vue'
import Switch from './new/switch.vue'
import Tag from './new/tag.vue'
import Badge from './new/badge.vue'
import Divider from './new/divider.vue'
import Loading from './new/loading.vue'
import Empty from './new/empty.vue'
import Avatar from './new/avatar.vue'
import Drawer from './new/drawer.vue'
import TabBtns from './new/tabBtns.vue'
import TabBtn from './new/tabBtn.vue'
import MdRender from '../md/md-render.vue'
import { RippleDirective } from '../directives/ripple.directive.js'
import { TooltipDirective } from '../directives/tooltip.directive.js'
import { ThrottleClickDirective } from '../directives/throttleClick.directive.js'

export const useComponents = (app: App) => {
  app.directive('voyo-ripple', RippleDirective)
  app.directive('yo-tooltip', TooltipDirective)
  app.directive('yo-throttle-click', ThrottleClickDirective)
  app.component('yo-btn', btn)
  app.component('yo-input', input)
  app.component('yo-snack', Snack)
  app.component('yo-toast', Toast)
  app.component('yo-modal', Modal)
  app.component('yo-img', Img)
  app.component('yo-ripple-radio', RippleRadio)
  app.component('yo-checkbox', CheckBox)
  app.component('yo-dropdown', Dropdown)
  app.component('yo-select', Select)
  app.component('yo-select-cascader', SelectCascader)
  app.component('yo-option', Option)
  app.component('yo-table', Table)
  app.component('yo-table-column', TableColumn)
  app.component('yo-table-row', TableRow)
  app.component('yo-confirm', YoConfirm)
  app.component('yo-card', Card)
  app.component('yo-card-header', CardHeader)
  app.component('yo-switch', Switch)
  app.component('yo-tag', Tag)
  app.component('yo-badge', Badge)
  app.component('yo-divider', Divider)
  app.component('yo-loading', Loading)
  app.component('yo-empty', Empty)
  app.component('yo-avatar', Avatar)
  app.component('yo-drawer', Drawer)
  app.component('yo-tab-btns', TabBtns)
  app.component('yo-tab-btn', TabBtn)
  app.component('md-render', MdRender)
}
