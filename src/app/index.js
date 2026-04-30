import { router } from './router'
import { pinia } from './store'

export function setupApp(app) {
  app.use(pinia)
  app.use(router)
}