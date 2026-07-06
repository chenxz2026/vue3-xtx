import request from '@/utils/request'

//处理面包屑
export const getCategoryAPI = (id) =>
  request.get('/category', { params: { id } })

//二级导航
//获取二级导航数据
export const getSubCategoryAPI = (id) =>
  request.get('/category/sub/filter', { params: { id } })

//二级导航商品
export const getSubCategoryGoodsAPI = (data) =>
  request.post('/category/goods/temporary', data)
