import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'

// Import Iconify
import { Icon } from '@iconify/vue'

const app = createApp(App)

// Register globally
app.component('Icon', Icon)

app.use(router)
app.mount('#app')