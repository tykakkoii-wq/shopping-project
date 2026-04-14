<template>
  <div class="addAddress">
    <van-nav-bar
      :title="isEdit ? '修改收货地址' : '添加收货地址'"
      left-arrow
      @click-left="$router.go(-1)"
    />
    <van-form @submit="onSubmit">
      <van-field
        v-model="name"
        name="name"
        label="姓名"
        placeholder="收货人姓名"
        :rules="[{ required: true, message: '请填写姓名' }]"
      />
      <van-field
        autocomplete="off"
        v-model="phone"
        name="phone"
        label="电话"
        placeholder="收货人手机号"
        :rules="[{ required: true, message: '请填写手机号' }]"
      />
      <cascader-select @change="region=$event" :addressArea="addressArea" ref="casc"></cascader-select>
      <van-field
        v-model="detail"
        name="detail"
        label="详细地址"
        placeholder="街道门牌、楼层房间号等信息"
        :rules="[{ required: true, message: '请填写地址' }]"
      />
      <van-field name="switch" label="设为默认地址" v-if="isEdit && addressInfo.address_id !== $store.state.address.defaultId">
        <template #input>
          <van-switch v-model="isDefault" size="20" />
        </template>
      </van-field>
      <div style="margin: 16px;">
        <van-button round block type="info" native-type="submit">保存</van-button>
      </div>
      <div style="margin: 16px;" v-if="isEdit">
        <van-button round block type="danger" native-type="button" @click="onDel">删除</van-button>
      </div>
    </van-form>
    <!-- <van-address-edit
      :area-list="areaList"
      :show-postal='false'
      :show-detail="false"
      :show-area="false"
      show-delete
      show-set-default
      show-search-result
      :search-result="searchResult"
      :area-columns-placeholder="['请选择', '请选择', '请选择']"
      @save="onSave"
      @delete="onDelete"
    >
      <template #default>
        <div>
          <cascader-select></cascader-select>
        </div>
        <div>
          <van-field v-model="text" label="详细地址" />
        </div>
      </template>
    </van-address-edit> -->
    <!-- {{ addressInfo }} -->
  </div>
</template>

<script>
// import { getAddressCityServer } from '@/api/address'
import { addAddressServer, delAddressServe, editAddressInfoServer, setAddressDefaultServe } from '@/api/address'
import CascaderSelect from '@/components/CascaderSelect.vue'
export default {
  components: {
    CascaderSelect
  },
  name: 'AddressFormComponent',
  data () {
    return {
      name: '',
      phone: '',
      detail: '',
      region: '',
      isDefault: false
      // isDel: true,
    }
  },
  methods: {
    async onSubmit (values) {
      // console.log(this.region)
      // console.log(values)
      const form = {
        name: this.name,
        detail: this.detail,
        phone: this.phone,
        region: this.region
      }
      // console.log(this.region, 'region')
      // console.log(form, 'form')
      // console.log(this.addressInfo.address_id, 'addressid')
      if (this.isEdit) {
        console.log('我是编辑')
        const data = {
          addressId: (this.addressInfo.address_id).toString(),
          form: form
        }
        const res = await editAddressInfoServer(data)
        this.$toast(res.message)
        setTimeout(() => {
          this.$router.replace('/address')
        }, 1000)
      } else {
        const res = await addAddressServer(form)
        // console.log(res)
        this.$toast(res.message)
        setTimeout(() => {
          this.$router.replace('/address')
        }, 1000)
      }
      if (this.isDefault) {
        await setAddressDefaultServe(this.addressInfo.address_id)
      }
    },
    onDel () {
      this.$dialog.confirm({
        title: '提示',
        message: '你确定要删除当前地址吗？'
      }).then(() => {
        this.$toast('确认删除')
        delAddressServe(this.addressInfo.address_id)
        this.$router.go(-1)
      }).catch(() => {
        // on cancel
      })
    },
    initData () {
      console.log(this.addressInfo)
      if (this.isEdit) {
        this.name = this.addressInfo.name
        this.phone = this.addressInfo.phone
        this.detail = this.addressInfo.detail
        this.isDefault = this.addressInfo.address_id === this.$store.state.address.defaultId
      }
    }
    // onSave (content) {
    //   this.$toast('save')
    //   console.log(content)
    // },
    // onDelete () {
    //   this.$Toast('delete')
    // },
    // async getAreaList () {
    //   const { data: { list } } = await getAddressCityServer()
    //   const provinceList = {}
    //   let provId = 100000
    //   const cityList = {}
    //   const countyList = {}
    //   Object.values(list).forEach(item => {
    //     provId = provId + 10000
    //     provinceList[provId] = item.name
    //     let cityId = provId
    //     Object.values(item.city).forEach(item => {
    //       cityId = cityId + 100
    //       cityList[cityId] = item.name
    //       let countId = cityId
    //       Object.values(item.region).forEach(item => {
    //         countId = countId + 1
    //         countyList[countId] = item.name
    //       })
    //     })
    //   })
    //   this.areaList = {
    //     province_list: provinceList,
    //     city_list: cityList,
    //     county_list: countyList
    //   }
    // }
  },
  computed: {
    addressArea () {
      return [
        {
          value: this.addressInfo.province_id,
          label: this.addressInfo.region.province
        },
        {
          value: this.addressInfo.city_id,
          label: this.addressInfo.region.city
        },
        {
          value: this.addressInfo.region_id,
          label: this.addressInfo.region.region
        }
      ]
    }
  },
  created () {
    // this.$store.dispatch('address/getAddressCity')
    // this.getAreaList()
    this.$store.dispatch('address/getAddressDefaultId')
    this.initData()
  },
  props: {
    addressInfo: Object,
    isEdit: Boolean
  }
}
</script>

<style>
</style>
