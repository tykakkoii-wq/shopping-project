import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
// import Vant from 'vant' // 全局
// import 'vant/lib/index.css'

// import { Button, Rate } from 'vant' // 按需
// import 'vant/lib/index.css'

import 'vant/lib/index.css' // 按需优化版
import '@/utils/vant.js'
import '@/style/common.less'

// Vue.use(Vant)

// Vue.use(Button)
// Vue.use(Rate)

Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
