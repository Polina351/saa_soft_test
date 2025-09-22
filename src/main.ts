import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { createPersistedState } from 'pinia-plugin-persistedstate'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import 'primeicons/primeicons.css'


const app = createApp(App);
const pinia = createPinia();

pinia.use(createPersistedState({
  storage: localStorage,
  auto: true
}));

app.use(pinia);

app.use(PrimeVue, {
  theme: {
    preset: Aura
  }
})

app.mount('#app');
