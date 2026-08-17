import { createApp } from 'vue'
import YoUI, { yoConfirm, snack, toast } from '../../src/index.ts'
import '../../styles/index.scss'

import App from './App.vue'

const app = createApp(App)
app.use(YoUI)

// expose utility functions on window for ad-hoc testing from devtools
;(window as any).yoConfirm = yoConfirm
;(window as any).snack = snack
;(window as any).toast = toast

app.mount('#app')