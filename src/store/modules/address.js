import { getAddressServer, getAddressDefaultServer } from '@/api/address'

export default {
  namespaced: true,
  state () {
    return {
      // addressInfo: {},
      chosenId: 0,
      addressList: [],
      defaultId: 0
      // city: {}
    }
  },
  mutations: {
    // setaddressInfo (state, detail) {
    //   state.addressInfo = detail
    //   console.log(detail)
    //   console.log(state.addressInfo, 1)
    // },
    // setAddressChosenId (state, chosenId) {
    //   state.chosenId = chosenId
    // },
    removeAddress (state) {
      state.addressList = []
    },
    setAddress (state, addressList) {
      state.addressList = addressList
      // console.log(addressList)
    },
    setAddressDefaultId (state, defaultId) {
      // console.log(defaultId, 'mutations')
      state.defaultId = defaultId
    }

  },
  actions: {
    // async getAddressInfo (context, addressId) {
    //   console.log(addressId)
    //   console.log('我执行了')
    //   const { data: { detail } } = await getAddressInfoServer(addressId)
    //   // console.log(detail, 1)
    //   context.commit('setaddressInfo', detail)
    // },
    async getAddress (context) {
      const { data: { list } } = await getAddressServer()
      context.commit('setAddress', list)
    },
    async getAddressDefaultId (context) {
      const { data: { defaultId } } = await getAddressDefaultServer()
      // console.log(defaultId, 'actions')
      context.commit('setAddressDefaultId', defaultId)
      // context.commit('setAddressChosenId', defaultId)
      // localStorage.setItem(JSON.stringify(defaultId))
    }
    // async getAddressCity (context) {
    //   const { data: { list } } = await getAddressCityServer()
    //   context.city = list
    //   // console.log(context.city)
    // }
  },
  getters: {
    REAddressList (state) {
      // console.log(state.addressList)
      const address = state.addressList.map(
        item => {
          return {
            id: item.address_id,
            name: item.name,
            tel: item.phone,
            address: item.region.city + item.region.province + item.region.region + item.detail,
            isDefault: item.address_id === state.defaultId
          }
        }
      )
      address.forEach((item, index) => {
        if (item.isDefault) {
          [address[0], address[index]] = [address[index], address[0]]
        }
      })
      // console.log(address)
      return address
    }
  }
}
