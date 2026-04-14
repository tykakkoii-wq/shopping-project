<template>
  <div class="goods-count">
    <button @click="sub">-</button>
    <input type="text" :value="value" @change="handleChange">
    <button @click="add">+</button>
  </div>
</template>

<script>
export default {
  props: {
    value: {
      type: Number,
      require: false,
      default: 1
    }
  },
  methods: {
    sub () {
      if (this.value <= 1) {
        return
      }
      this.$emit('input', this.value - 1)
    },
    add () {
      this.$emit('input', this.value + 1)
    },
    handleChange (e) {
      const num = +e.target.value
      if (isNaN(num)) {
        // this.$emit('input', 100) // x如果上传的值和原值相等就不改变视图
        e.target.value = this.value
        return
      }
      this.$emit('input', num)
    }
  }
}
</script>

<style lang="less" scoped>
.goods-count {
    width: 110px;
    display: flex;
    button {
        width: 30px;
        outline: none;
        border: none;
        background-color: #efefef;
    }
    input {
        width: 40px;
        height: 30px;
        outline: none;
        border: none;
        margin: 0 5px;
        background-color: #efefef;
        text-align: center;
    }
}
</style>
