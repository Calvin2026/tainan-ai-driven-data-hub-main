import { createApp } from 'vue'

import { createPinia } from 'pinia'

import App from '@/App.vue'
import '@/assets/main.css'
import router from '@/router'
import { useAuthStore } from '@/stores/authStore'
import '@/validation/validationRules'

const app = createApp(App)

app.use(createPinia())

// 初始化認證狀態
const authStore = useAuthStore()
authStore.initAuth()

app.use(router)

app.mount('#app')
