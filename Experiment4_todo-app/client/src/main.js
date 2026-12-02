// src/main.js
// Creates the app, installs Pinia before anything else uses a store, and mounts it.
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './style.css'

createApp(App).use(createPinia()).mount('#app')
