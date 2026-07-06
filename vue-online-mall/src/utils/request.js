import axios from 'axios'
import router from '@/router'
import { useUserStore } from '@/stores'
import { ElMessage } from 'element-plus' // 确保引入了 ElMessage

const request = axios.create({
  baseURL: 'https://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout: 15000
})

// 添加请求拦截器
request.interceptors.request.use(
  function (config) {
    const userStore = useUserStore()
    if (userStore.userInfo?.token) {
      config.headers.Authorization = `Bearer ${userStore.userInfo.token}`
    }
    return config
  },
  function (error) {
    return Promise.reject(error)
  }
)

// 添加响应拦截器
request.interceptors.response.use(
  function (response) {
    return response
  },
  function (error) {
    // ✨ 加上安全的条件守护（Optional Chaining），防止接口报错时前端直接崩溃
    const msg = error.response?.data?.msg || error.message || '网络请求错误'
    ElMessage.warning(msg)

    // 401 处理
    if (error.response && error.response.status === 401) {
      ElMessage.error('登录已过期，请重新登录')
      const userStore = useUserStore()
      userStore.clearUserInfo()
      router.push('/login')
    }
    return Promise.reject(error)
  }
)

export default request
