import request from '@/utils/request'

//商品详情
export const getGoodsDetail = (id) => request.get('/goods', { params: { id } })
