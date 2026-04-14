<template>
  <div>
    <router-view></router-view>
    <van-tabbar active-color="skyblue" inactive-color="black" route>
      <van-tabbar-item to="/home" icon="wap-home">首页</van-tabbar-item>
      <van-tabbar-item to="/category" icon="bars">分类</van-tabbar-item>
      <van-tabbar-item to="/cart" icon="shopping-cart">购物车</van-tabbar-item>
      <van-tabbar-item to="/user" icon="contact">我的</van-tabbar-item>
    </van-tabbar>
    <!-- <van-tabbar active-color="skyblue" inactive-color="black">
      <van-tabbar-item @click="$router.push('/home')" icon="wap-home">首页</van-tabbar-item>
      <van-tabbar-item @click="$router.push('/category')" icon="bars">分类</van-tabbar-item>
      <van-tabbar-item @click="$router.push('/cart')" icon="shopping-cart">购物车</van-tabbar-item>
      <van-tabbar-item @click="$router.push('/user')" icon="contact">我的</van-tabbar-item>
    </van-tabbar> -->
  </div>
</template>

<script>
export default {
  name: 'LayoutIndex',
  data () {
    return {
      // active: 0
    }
  }
}
</script>

<style>

</style>
