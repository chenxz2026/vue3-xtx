import request from '@/utils/request'

/* 
params:{
  orderState:0,
  page:1,
  pageSize:2,
}
*/

export const getOrderList = (params) => {
  return request({
    url: '/member/order',
    method: 'get',
    params
  })
}
