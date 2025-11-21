import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { VueTelegramPlugin } from "vue-tg";
import './assets/css/variables-telegram.css';
import './assets/css/main.css';  // ваш основной css


const app = createApp(App)

// Register Lucide icons globally
app.use(router)
app.use(VueTelegramPlugin)

app.mount('#app')
