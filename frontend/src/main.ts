import { createSSRApp } from 'vue'
import { createPinia } from 'pinia'
import WotDesign from 'wot-design-uni'
import App from './App.vue'
import './styles/global.scss'
import 'wot-design-uni/index.css'

export function createApp() {
  const app = createSSRApp(App)
  app.use(createPinia())
  app.use(WotDesign)

  return {
    app
  }
}
