import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import vuetify from './plugins/vuetify';
import { routes } from './routes';
import Bugsnag from '@bugsnag/js';
import BugsnagPluginVue from '@bugsnag/plugin-vue';

Bugsnag.start({
  apiKey: "5b9fda594cdcd91241a901fb6870b9e1",
  plugins: [new BugsnagPluginVue()]
})
window.Bugsnag = Bugsnag;

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Replaces vue-meta: each route sets its own title and description
const defaultDescription = document.querySelector('meta[name="description"]')?.getAttribute('content');
router.afterEach((to) => {
  document.title = to.meta.title || "Filtos";
  document.querySelector('meta[name="description"]')
    ?.setAttribute('content', to.meta.description || defaultDescription);
});

const app = createApp(App);

app.mixin({
  data() {
    return {
      css: {
        main: "#852196",
        dark: "#581663",
        light: "#C85DE3",
        spotify: "#1DB954",
        sheetBackground: "#D376E340"
      }
    }
  }
})

app.use(Bugsnag.getPlugin('vue'));
app.use(vuetify);
app.use(router);
app.mount('#app');
