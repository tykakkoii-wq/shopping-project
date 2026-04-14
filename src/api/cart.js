import request from '@/utils/request'

// 添加购物车商品
export const addCart = (goodsId, goodsNum, goodsSkuId) => {
  return request.post('/cart/add', {
    goodsId,
    goodsNum,
    goodsSkuId
  })
}

// 获取购物车列表
export const cartList = () => {
  return request.get('cart/list')
}

// 更新购物车列表
export const updateCart = (goodsId, goodsNum, goodsSkuId) => {
  return request.post('/cart/update', {
    goodsId,
    goodsNum,
    goodsSkuId
  })
}

// 删除购物车商品
export const delCart = (cartIds) => {
  return request.post('cart/clear', {
    cartIds
  })
}
