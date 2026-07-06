import request from '@/utils/request'

//一级导航数据获取
export const getCategoryApi = () => request.get('/home/category/head')
