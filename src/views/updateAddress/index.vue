<template>
  <div class="updateAddress" :isEdit="true">
    <AddressForm :isEdit="true" v-if="addressInfo.address_id" :addressInfo="addressInfo"></AddressForm>
  </div>
</template>

<script>
import { getAddressInfoServer } from '@/api/address'
import AddressForm from '@/components/AddressForm.vue'
export default {
  components: {
    AddressForm
  },
  name: 'UpdataAddressIndex',
  data () {
    return {
      addressInfo: {}
    }
  },
  methods: {
    async getAddressInfo (addressId) {
      const { data: { detail } } = await getAddressInfoServer(addressId)
      // console.log(detail, 1)
      this.addressInfo = detail
      console.log(this.addressInfo, 1)
    }
  },
  created () {
    this.getAddressInfo(this.$route.params.id)
  }
}
</script>

<style></style>
