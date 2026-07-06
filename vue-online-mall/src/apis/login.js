import request from '@/utils/request'

//登录
export const loginApi = ({ account, password }) =>
  request.post('/login', { account, password })
