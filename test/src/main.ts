import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import YoUI from '../../src'
import './style.scss'

const app = createApp(App)
app.use(YoUI)
app.use(router)
app.mount('#app')
