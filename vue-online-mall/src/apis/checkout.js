import request from '@/utils/request'

export const getCheckInfoApi = () => request.get('/member/order/pre')

//提交订单
export const postOrderApi = (data) => request.post('/member/order', data)
