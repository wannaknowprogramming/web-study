import { h } from 'vue';
import singleSpaVue from 'single-spa-vue';
import App from './App.vue';

const lifecycles = singleSpaVue({
  createApp: ({ appOptions, props }) => ({ ...appOptions, render: () => h(App, props) }),
  appOptions: { render: () => h(App) },
  handleInstance: (instance) => instance,
  domElementGetter: () => document.querySelector('#vue-mf')
});

export const { bootstrap, mount, unmount } = lifecycles;
