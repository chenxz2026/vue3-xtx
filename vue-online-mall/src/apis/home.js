import request from '@/utils/request'

// 获取首页轮播图数据
export const getBannerApi = () => request.get('/home/banner')

// 获取新鲜好物数据
export const getHomeNew = () =>
  request.get('/home/new', { params: { limit: 4 } })
// 获取人气推荐数据
export const getHomeHot = () => request.get('/home/hot')
// 获取热门品牌数据
export const getHomeBrand = () =>
  request.get('/home/brand', { params: { limit: 10 } })
//获取homegooods
export const getHomeGoods = () => request.get('/home/goods')
