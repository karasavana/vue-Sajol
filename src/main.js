import { createApp } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import App from './App.vue';

// 🎯 IMPORT BOOTSTRAP CSS HERE 🎯
import 'bootstrap/dist/css/bootstrap.css';

import MainTracker from './components/MainTracker.vue';
import GoalSettings from './components/GoalSettings.vue';

const routes = [
  {
    path: '/',
    name: 'tracker',
    component: MainTracker
  },
  {
    path: '/goals',
    name: 'goals',
    component: GoalSettings
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_BASE_URL),
  routes,
});

const app = createApp(App);
app.use(router);
app.mount('#app');
