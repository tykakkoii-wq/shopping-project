<template>
  <div class="order">
    <van-nav-bar title="我的订单" left-arrow @click-left="$router.go(-1)"/>
    <van-tabs v-model="active" @click="getOrderList">
      <van-tab name="all" title="全部"></van-tab>
      <van-tab name="payment" title="待支付"></van-tab>
      <van-tab name="delivery" title="待发货"></van-tab>
      <van-tab name="received"  title="待收货"></van-tab>
      <van-tab name="comment" title="待评价"></van-tab>
    </van-tabs>

    <OrderListItem v-for="item in orderList" :key="item.order_id"  :orderList="item"></OrderListItem>
  </div>
</template>

<script>
import { getOrderListServer } from '@/api/order'
import OrderListItem from '@/components/OrderListItem.vue'
export default {
  name: 'OrderIndex',
  components: {
    OrderListItem
  },
  data () {
    return {
      active: this.$route.query.dataType || 'all',
      orderList: {}
    }
  },
  methods: {
    async getOrderList () {
      const { data: { list } } = await getOrderListServer(this.active)
      list.data.forEach(item => {
        item.total_num = item.goods.reduce((sum, item) => item.total_num + sum, 0)
      })
      console.log(list)
      this.orderList = list.data
    }
  },
  created () {
    this.getOrderList()
  }
}
</script>

<style lang="less" scoped>
.order {
  background-color: #fafafa;
}
.van-tabs {
  position: sticky;
  top: 0;
}
</style>
