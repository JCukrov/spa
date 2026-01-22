import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router/index.ts'

const app = createApp(App)

app.use(createPinia())                  //10. Store(Pinia)- kreiranje Pinia store-a
app.use(router)                         //7. Routing - koristenje router-a u aplikaciji

app.mount('#app')
