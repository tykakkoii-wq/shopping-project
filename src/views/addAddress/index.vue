<template>
  <div class="AddAddress">
    <AddressForm :isEdit="false"></AddressForm>
  </div>
</template>

<script>
import AddressForm from '@/components/AddressForm.vue'
export default {
  name: 'AddAddressIndex',
  components: {
    AddressForm
  },
  data () {
    return {}
  }
}
</script>

<style>

</style>
