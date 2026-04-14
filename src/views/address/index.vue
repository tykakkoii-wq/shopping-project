<template>
  <div class="address">
    <van-nav-bar
      title="收货地址"
      left-arrow
      @click-left="$router.go(-1)"
    />
    <van-address-list
      v-model="chosenAddressId"
      :list="addressList"
      default-tag-text="默认"
      @add="onAdd"
      @edit="onEdit"
      @click="localStorage.setItem('choseAddress', choseAddress)"
    />
    <div>
      <!-- {{ $store.getters['address/defaultId'] }}   -->
        <!-- {{ addressList }} -->
    </div>
  </div>
</template>

<script>
export default {
  name: 'AddressIndex',
  data () {
    return {
      chosenAddressId: 0
    }
  },
  methods: {
    onAdd () {
      // this.$Toast('新增地址')
      this.$router.push('/address/addaddress')
    },
    onEdit (item, index) {
      this.$toast('编辑地址:' + index)
      // console.log(item)
      this.$router.push({
        path: `/address/updateaddress/${item.id}`
        // path: '/address/updateaddress'
      })
    }
  },
  computed: {
    // 此方案回显过慢,刚进页面看到的选中还是上一次的computer缓存
    // chosenAddressId: {
    //   get () {
    //     return this.$store.state.address.chosenId
    //   },
    //   set (value) {
    //     this.$store.commit('address/setAddressChosenId', value)
    //   }
    // },
    addressList () {
      // const address = this.$store.state.address.addressList.map(
      //   item => {
      //     return {
      //       id: item.address_id,
      //       name: item.name,
      //       tel: item.phone,
      //       address: item.region.city + item.region.province + item.region.region + item.detail,
      //       isDefault: item.address_id === this.$store.state.address.defaultId
      //     }
      //   }
      // )
      // address.forEach((item, index) => {
      //   if (item.isDefault) {
      //     [address[0], address[index]] = [address[index], address[0]]
      //   }
      // })
      // console.log(address)
      return this.$store.getters['address/REAddressList']
    }
  },
  watch: {
  // watch不需要使用this
    '$store.state.address.defaultId': {
      immediate: true,
      handler (newValue) {
        this.chosenAddressId = newValue
      }
    }
  },
  created () {
    this.$store.dispatch('address/getAddress')
    this.$store.dispatch('address/getAddressDefaultId')
  }
}
</script>

<style lang="less" scoped>
</style>
