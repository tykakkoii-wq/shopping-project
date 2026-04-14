import request from '@/utils/request'

// 获取地址列表
export const getAddressServer = () => {
  return request.get('/address/list')
}

// 获取默认地址id
export const getAddressDefaultServer = () => {
  return request.get('/address/defaultId')
}

// 获取地区
export const getAddressCityServer = () => {
  return request.get('/region/tree')
}

// 添加地址
export const addAddressServer = (form) => {
  return request.post('/address/add', {
    form
  })
}

// 获取地址详细信息
export const getAddressInfoServer = (addressId) => {
  return request('/address/detail', {
    params: {
      addressId
    }
  })
}

// 编辑地址
export const editAddressInfoServer = (data) => {
  return request.post('/address/edit', data)
}

// 设置默认地址
export const setAddressDefaultServe = (addressId) => {
  return request.post('/address/setDefault', {
    addressId
  })
}

// 删除地址
export const delAddressServe = (addressId) => {
  return request.post('/address/remove', {
    addressId
  })
}
