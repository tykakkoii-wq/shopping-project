<template>
  <div class="cascader-select">
    <van-field
      v-model="fieldValue"
      is-link
      readonly
      name="area"
      label="地区"
      placeholder="请选择所在地区"
      @click="show = true"
      :rules="[{ required: true, message: '请填写地区' }]"
    />
    <van-popup v-model="show" round position="bottom">
      <van-cascader
        title="请选择所在地区"
        :options="options"
        v-model="cascaderValue"
        @close="show = false"
        @finish="onFinish"
      />
    </van-popup>
  </div>
</template>

<script>
import { getAddressCityServer } from '@/api/address'

export default {
  name: 'CascaderSelect',
  data () {
    return {
      cascaderValue: this.addressArea[2].value,
      show: false,
      fieldValue: '',
      // 选项列表，children 代表子选项，支持多级嵌套
      options: [],
      region: []
    }
  },
  methods: {
    async getAreaList () {
      const { data: { list } } = await getAddressCityServer()
      // console.log(list)
      // console.log(Object.keys(list))
      // console.log(Object.values(list))
      let provinceList = {}
      Object.values(list).forEach(item => {
        provinceList = {
          value: item.id,
          text: item.name,
          children: []
        }
        // provinceList.id = item.id
        // console.log(provId, '我是省份')
        Object.values(item.city).forEach(item => {
          // console.log(cityId, '我是城市')
          const cityList = {
            value: item.id,
            text: item.name,
            children: []
          }
          provinceList.children.push(cityList)
          Object.values(item.region).forEach(item => {
            const countyList = {
              value: item.id,
              text: item.name
            }
            cityList.children.push(countyList)
          })
        })
        this.options.push(provinceList)
      })
      // console.log(provinceList)
      // console.log(cityList)
      // console.log(countyList)
      // console.log(this.options)
    },
    // 全部选项选择完毕后，会触发 finish 事件
    onFinish ({ selectedOptions }) {
      this.show = false
      this.fieldValue = selectedOptions.map((option) => option.text).join('/')
      this.region = [
        {
          value: selectedOptions[0].value,
          label: selectedOptions[0].text
        },
        {
          value: selectedOptions[1].value,
          label: selectedOptions[1].text
        },
        {
          value: selectedOptions[2].value,
          label: selectedOptions[2].text
        }
      ]
      // console.log(this.region)
      this.$emit('change', this.region)
    },
    getArea () {
      console.log(this.addressArea, 2)
      this.region = this.addressArea
      this.fieldValue = this.addressArea.map(item => {
        return item.label
      }).join('/')
      this.$emit('change', this.region)
    }
  },
  created () {
    this.getAreaList()
    if (this.addressArea[0].value) {
      this.getArea()
    }
  },
  props: {
    addressArea: Array
  }
}
</script>

<style scoped>
</style>
