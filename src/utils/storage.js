const INFO_KEY = 'ty_user_info'
const HISTORY = 'search_history'

// 获取本地用户凭证
export const getInfo = () => {
  return localStorage.getItem(INFO_KEY) ? JSON.parse(localStorage.getItem(INFO_KEY)) : { token: '', userId: '' }
}
// 持久化存储用户凭证
export const setInfo = (userInfo) => {
  localStorage.setItem(INFO_KEY, JSON.stringify(userInfo))
}
// 删除本地用户凭证
export const removeInfo = () => {
  localStorage.removeItem(INFO_KEY)
}

// 获取历史记录
export const getHistory = () => {
  return localStorage.getItem(HISTORY) ? JSON.parse(localStorage.getItem(HISTORY)) : []
}
// 设置历史搜索
export const setHistory = (arr) => {
  localStorage.setItem(HISTORY, JSON.stringify(arr))
}
