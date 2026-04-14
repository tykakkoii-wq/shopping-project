import request from '@/utils/request'

// 获取订单
export const getOrderServer = (mode, obj) => {
  return request.get('/checkout/order', {
    params: {
      mode,
      delivery: 10,
      couponId: 0,
      isUsePoints: 0,
      ...obj
    }
  })
}

// 提交订单
export const submitOrderServer = (mode, remark, obj) => {
  return request.post('/checkout/submit', {
    isUsePoints: 0,
    mode: mode,
    payType: 10,
    remark: remark,
    ...obj
  })
}

// 订单列表
export const getOrderListServer = (dataType) => {
  return request('/order/list', {
    params: {
      dataType,
      page: 1
    }
  })
}
