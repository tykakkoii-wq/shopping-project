import axios from 'axios'
import { Toast } from 'vant'
import store from '@/store'

const instance = axios.create({
  baseURL: 'http://smart-shop.itheima.net/index.php?s=/api',
  timeout: 5000
})

// 添加请求拦截器
instance.interceptors.request.use(function (config) {
  // 在发送请求之前做些什么
  Toast.loading({
    message: '加载中...', // 提示框文本
    forbidClick: true, // 背景不可触
    loadingType: 'spinner', // 加载框的另一个类型，删除就是默认类型
    duration: 0 // 值为0，不会消失，默认是2000ms
  })
  config.headers['Access-Token'] = store.getters.token
  config.headers.platform = 'H5'
  return config
}, function (error) {
  // 对请求错误做些什么
  return Promise.reject(error)
})

// 添加响应拦截器
instance.interceptors.response.use(function (response) {
  // 2xx 范围内的状态码都会触发该函数。
  // 对响应数据做点什么
  const res = response.data
  if (res.status !== 200) {
    // toast采用单例模式，同一时间只会有一个toast，后来者会替换前面的
    Toast(res.message)
    return Promise.project(res)
  }
  // console.log(res)
  Toast.clear() // 请求成功关闭toast
  return res
}, function (error) {
  // 超出 2xx 范围的状态码都会触发该函数。
  // 对响应错误做点什么
  return Promise.reject(error)
})

export default instance
