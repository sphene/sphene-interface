import './css/main.scss'
import { createApp } from 'vue';
import App from './App.vue'
import router from './router'
import store from './store'

import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import FloatingVue from 'floating-vue'
import LvProgressBar from 'lightvue/progress-bar'

import { 
  faSliders, 
  faCircleNotch, 
  faPlay, 
  faCircleStop, 
  faPause, 
  faRecordVinyl, 
  faCheck, 
  faExclamation, 
  faTimes, 
  faChevronDown, 
  faChevronUp 
} from '@fortawesome/free-solid-svg-icons'

import 'floating-vue/dist/style.css'

window.axios = require('axios');
window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';

library.add(
  faSliders, 
  faCircleNotch, 
  faPlay, 
  faCircleStop, 
  faPause, 
  faRecordVinyl, 
  faCheck, 
  faExclamation, 
  faTimes, 
  faChevronDown, 
  faChevronUp
)

if (process.env.NODE_ENV !== 'production') {
  const DEBUG_BACKGROUND = require('./assets/debug-background.png');

  global.Sphene = require('./utils/sphene/sphene').default;
  global.CLI = require('./utils/sphene/cli/cli').default;
  document.body.style.background = "url(" + DEBUG_BACKGROUND + ") no-repeat center center";
  document.body.style.backgroundSize = "cover";
}

createApp(App)
    .use(router)
    .use(store)
    .use(FloatingVue)
    .component('LvProgressBar', LvProgressBar)
    .component('font-awesome-icon', FontAwesomeIcon)
    .mount('#app')