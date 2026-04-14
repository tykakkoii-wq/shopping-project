import Vue from 'vue'
import VueRouter from 'vue-router'

import Layout from '@/views/layout'
import Home from '@/views/layout/home.vue'
import Category from '@/views/layout/category.vue'
import Cart from '@/views/layout/cart.vue'
import User from '@/views/layout/user.vue'

import store from '@/store'
// 路由懒加载,按需加载组件
const Login = () => import('@/views/login')
const MyOrder = () => import('@/views/myOrder')
const Search = () => import('@/views/search')
const Pay = () => import('@/views/pay')
const ProductDetail = () => import('@/views/productDetail')
const SearchList = () => import('@/views/searchList')
const Address = () => import('@/views/address')
const AddAddress = () => import('@/views/addAddress')
const UpdateAddress = () => import('@/views/updateAddress')
Vue.use(VueRouter)

const router = new VueRouter({
  routes: [
    {
      path: '/',
      component: Layout,
      redirect: '/home',
      children: [
        { path: '/home', component: Home },
        { path: '/category', component: Category },
        { path: '/cart', component: Cart },
        { path: '/user', component: User }
      ]
    },
    { path: '/login', component: Login },
    { path: '/myorder', component: MyOrder },
    { path: '/search', component: Search },
    { path: '/pay', component: Pay },
    { path: '/productdetail/:id', component: ProductDetail },
    { path: '/searchlist', component: SearchList },
    { path: '/address', component: Address },
    { path: '/address/addaddress', component: AddAddress },
    { path: '/address/updateaddress/:id?', component: UpdateAddress }
  ]
})

const rootpage = ['/myorder', '/pay']

router.beforeEach((to, from, next) => {
  // console.log(to, from, next)
  // 非权限页面游客也可以进入
  if (!rootpage.includes(to.path)) {
    next()
    return
  }
  // 权限页面需要token
  // if (store.state.user.userInfo.token) {
  if (store.getters.token) {
    next()
  } else {
    next('/login')
  }
})

export default router
