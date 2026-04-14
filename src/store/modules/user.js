import { getInfo, setInfo } from '@/utils/storage'

export default {
  namespaced: true,
  state () {
    return {
      userInfo: getInfo()
    }
  },
  mutations: {
    setUser (state, obj) {
      state.userInfo = obj
      setInfo(obj)
    }
  },
  actions: {
    logout (context) {
      context.commit('setUser', {})
      context.commit('address/removeAddress', null, { root: true })
      context.commit('cart/removeCartList', null, { root: true })
    }
  },
  getters: {

  }
}
