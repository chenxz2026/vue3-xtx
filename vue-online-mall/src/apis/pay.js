import request from '@/utils/request'

export const getPayDetailApi = (id) => request.get(`/member/order/${id}`)
