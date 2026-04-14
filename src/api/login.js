import request from '@/utils/request.js'
// 获取验证码图片
export const getPicApi = () => {
  return request.get('/captcha/image')
}
// 获取短信验证码
export const getMsgCodeApi = (captchaCode, captchaKey, mobile) => {
  return request.post('/captcha/sendSmsCaptcha', {
    form: {
      captchaCode,
      captchaKey,
      mobile
    }
  })
}
// 登录
export const loginApi = (mobile, smsCode) => {
  return request.post('/passport/login', {
    form: {
      isParty: false,
      mobile,
      partyData: {},
      smsCode
    }
  })
}
