<template>
  <div>
    <van-nav-bar
      title="会员登录"
      left-arrow
      @click-left="$router.go(-1)"
    />
    <div class="container">
      <div class="title">
        <h3>手机号登录</h3>
        <p>未注册的手机号登录后将自动注册</p>
      </div>

      <div class="form">
        <div class="form-item">
          <input class="inp" maxlength="11" placeholder="请输入手机号码" type="text" v-model="mobile">
        </div>
        <div class="form-item">
          <input class="inp" maxlength="5" placeholder="请输入图形验证码" type="text" v-model="verification">
          <img v-if="pic" :src="pic" @click="getPic">
        </div>
        <div class="form-item">
          <input class="inp" placeholder="请输入短信验证码" type="text" v-model="msgVerification">
          <button @click="countDown">
            {{ timer ? second + 's后可重新获取' : '获取验证码' }}
          </button>
        </div>
      </div>

      <div class="login-btn" @click="login">登录</div>
    </div>
  </div>
</template>

<script>
// import request from '@/utils/request'
import { getMsgCodeApi, getPicApi, loginApi } from '@/api/login'

export default {
  name: 'LoginIndex',
  data () {
    return {
      pic: '',
      picKey: '',
      second: '',
      timer: null,
      mobile: '',
      verification: '',
      msgVerification: ''
    }
  },
  created () {
    this.getPic()
  },
  // 离开登录页面，需要将定时器删除
  destroyed () {
    clearInterval(this.timer)
    this.timer = null
  },
  methods: {
    // 获取验证码图片
    async getPic () {
      const { data: { base64, key } } = await getPicApi()
      this.pic = base64
      this.picKey = key
      // this.$toast('成功获取验证图片')
    },
    // 短信验证倒计时
    countDown () {
      if (this.testMobile()) {
        this.$toast('请输入正确的手机号')
        return
      }
      if (this.testVerification()) {
        this.$toast('验证码错误，请重新输入')
        this.getPic()
        return
      }
      this.getMsgCode()
      this.$toast('短信发送成功')
      if (!this.timer) {
        this.second = 5
        this.timer = setInterval(() => {
          if (this.second <= 1) {
            clearInterval(this.timer)
            this.timer = null
          }
          this.second--
        }, 1000)
      }
    },
    // 测试手机号格式
    testMobile () {
      if (!/^1[3-9]\d{9}$/.test(this.mobile)) return true
    },
    // 测试图片验证码格式
    testVerification () {
      if (!/^\w{4}$/.test(this.verification)) return true
    },
    // 获取手机验证码
    async getMsgCode () {
      const res = await getMsgCodeApi(this.pic, this.key, this.mobile)
      console.log(res) // 模拟将验证码发送至手机
    },
    // 登录
    async login () {
      if (this.testMobile()) {
        this.$toast('请输入正确的手机号')
        return
      }
      if (this.testVerification()) {
        this.$toast('验证码错误，请重新输入')
        this.getPic()
        return
      }
      if (!/^\d{6}$/.test(this.msgVerification)) {
        this.$toast('短信验证码错误，请重新输入')
        return
      }
      const res = await loginApi(this.mobile, this.msgVerification)
      // 将token等用户凭证存入vuex
      this.$store.commit('user/setUser', res.data)
      // console.log(res)
      this.$toast(res.message)
      const url = this.$route.query.url || '/'
      this.$router.replace(url)
    }
  }
}
</script>

<style lang="less" scoped>
.container {
  padding: 49px 29px;

  .title {
    margin-bottom: 20px;
    h3 {
      font-size: 26px;
      font-weight: normal;
    }
    p {
      line-height: 40px;
      font-size: 14px;
      color: #b8b8b8;
    }
  }

  .form-item {
    border-bottom: 1px solid #f3f1f2;
    padding: 8px;
    margin-bottom: 14px;
    display: flex;
    align-items: center;
    .inp {
      display: block;
      border: none;
      outline: none;
      height: 32px;
      font-size: 14px;
      flex: 1;
    }
    img {
      width: 94px;
      height: 31px;
    }
    button {
      height: 31px;
      border: none;
      font-size: 13px;
      color: #cea26a;
      background-color: transparent;
      padding-right: 9px;
    }
  }

  .login-btn {
    width: 100%;
    height: 42px;
    margin-top: 39px;
    background: linear-gradient(90deg,#ecb53c,#ff9211);
    color: #fff;
    border-radius: 39px;
    box-shadow: 0 10px 20px 0 rgba(0,0,0,.1);
    letter-spacing: 2px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}

.van-nav-bar {
  .van-nav-bar__arrow {
    color: red !important;
  }
  .van-nav-bar__text {
    color: red
  }
}
</style>
