import request from '@/utils/request'

//加入购物车
export const addCartApi = ({ skuId, count }) =>
  request.post('/member/cart', { skuId, count })

//获取购物车列表
export const getCartListApi = () => request.get('/member/cart')

//删除购物车
export const delCartApi = (ids) =>
  request.delete('/member/cart', { data: { ids } })

//合并购物车
export const mergeCartApi = (data) => request.post('/member/cart/merge', data)

//更新购物车
// 更新购物车
export const updateCartApi = (id, { count, selected }) => {
  const data = {}
  if (count !== undefined) data.count = count
  if (selected !== undefined) data.selected = selected

  return request.put(`/member/cart/${id}`, data)
}
