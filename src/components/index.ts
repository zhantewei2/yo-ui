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
import YoConfirm from './yoConfirm.vue'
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
  app.component('yo-confirm', YoConfirm)
}
