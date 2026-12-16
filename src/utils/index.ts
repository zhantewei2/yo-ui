import { Subject } from './subject'

// 汇总各工具模块，作为 @voyo/yo-ui/utils 的统一出口
export * from './AnimateUtils'
export * from './htmlChar'
export * from './imgUtils'
export * from './overlayStack'
export * from './posUtils'
export * from './queue'
export * from './render'
export * from './scrollAn'
export * from './subject'
export * from './yoUtils'

export type ColorType = 'primary' | 'secondary' | 'warn' | 'error' | 'success' | 'gentle'
export type SnackType = 'warn' | 'info' | 'error'
export type SnackParams = {
  type?: SnackType
  message: string
  duration?: number
}
export type ConfirmParams = {
  html: string
  title: string
  confirmText?: string
  cancelText?: string
  confirmType?: ColorType
  cb: (v: boolean) => Promise<void>
}

const snackDuration = 3500
const snackDefaultType: SnackType = 'warn'

export const confirmSubject = new Subject<ConfirmParams>()
export const snackSubject = new Subject<SnackParams>()
export const toastSubject = new Subject<{ message: string; duration: number }>()

export const snack = (message: string | SnackParams): void => {
  let params = typeof message === 'string' ? { message } : message
  params.duration = params.duration || snackDuration
  params.type = params.type || snackDefaultType
  snackSubject.next(params)
}

export const toastSuccess = (msg: string, duration: number = 2000) => {
  toast(`<div class="flex-v-mid">
    <img src="success.svg" class="yo-mini-icon" />
    <span class="ml-2">${msg}</span>
  </div>`, duration)
}

export const toast = (msg: string, duration: number = 2000) => {
  toastSubject.next({ message: msg, duration })
}

export const yoConfirm = (params: ConfirmParams) => {
  confirmSubject.next(params)
}
