import { createApp } from 'vue'
import App from './App.vue'
import PrivacyPolicy from './components/PrivacyPolicy.vue'
import './index.css'

const isPrivacy = ['/privacy', '/privacy/', '/privacy.html'].includes(window.location.pathname)
createApp(isPrivacy ? PrivacyPolicy : App).mount('#root')
