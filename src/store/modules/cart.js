import { cartList, delCart, updateCart } from '@/api/cart'

export default {
  namespaced: true,
  state () {
    return {
      cartList: []
    }
  },
  mutations: {
    removeCartList (state) {
      state.cartList = []
    },
    // 设置购物车列表的值
    setCartList (state, newList) {
      state.cartList = newList
    },
    // 处理复选框
    handleChecked (state, id) {
      const goods = state.cartList.find(item => item.goods_id === id)
      goods.isCheck = !goods.isCheck
    },
    // 处理全选框
    handleAllChecked (state, flag) {
      state.cartList.forEach(item => { item.isCheck = flag })
    },
    // 处理更新购物车
    handleUpdataCart (state, { id, num }) {
      const goods = state.cartList.find(item => item.goods_id === id)
      goods.goods_num = num
    }
  },
  actions: {
    // 获取购物车列表
    async getCartListAction (context) {
      const { data } = await cartList()
      console.log(data)
      data.list.forEach(item => {
        item.isCheck = true
      })
      // data.list[1].isCheck = true
      context.commit('setCartList', data.list)
      // console.log(data.list)
      // console.log(context.getters.getCartCategoreTotal)
    },
    // 更新商品列表
    async updateCartAction (context, { id, num, skuId }) {
      context.commit('handleUpdataCart', { id, num })
      await updateCart(id, num, skuId)
    },
    async delCartAction (context) {
      const id = context.getters.getSelCartList.map(item => item.id)
      // console.log(id)
      await delCart(id)
    }
  },
  getters: {
    // 计算购物车商品类数
    getCartCategoreTotal (state) {
      return state.cartList.length
    },
    // 计算商品总数
    getCartTotal (state) {
      return state.cartList.reduce((sum, item) => sum + item.goods_num, 0)
    },
    // 计算选中商品列表
    getSelCartList (state) {
      return state.cartList.filter(item => item.isCheck)
    },
    // 计算选中商品总数
    getSelCartTotal (state, getters) {
      return getters.getSelCartList.reduce((sum, item) => sum + item.goods_num, 0)
    },
    // 计算选中商品总价
    getSelCartMoney (state, getters) {
      return getters.getSelCartList.reduce((sum, item) => sum + item.goods_num * item.goods.goods_price_min, 0).toFixed(2)
    },
    // 检验是否全选
    testAllChecked (state) {
      return state.cartList.every(item => item.isCheck)
    }
  }
}
