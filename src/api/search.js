import request from '@/utils/request'

// 获取商品列表
export const getSearchList = (categoryId, goodsName, page) => {
  return request.get('/goods/list', {
    params: {
      categoryId,
      goodsName,
      page
    }
  })
}
