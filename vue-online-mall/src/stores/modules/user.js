import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { loginApi } from '@/apis/login'
import { useCartStore } from './cart'
import { mergeCartApi } from '@/apis/cart'

export const useUserStore = defineStore(
  'user',
  () => {
    const userInfo = ref({})
    const cartStore = useCartStore()
    const getUserInfo = async ({ account, password }) => {
      const res = await loginApi({
        account,
        password
      })
      userInfo.value = res.data.result
      //合并本地购物车
      await mergeCartApi(
        cartStore.cartList.map((item) => ({
          skuId: item.skuId,
          selected: item.selected,
          count: item.count
        }))
      )
      cartStore.reCartList()
    }

    const clearUserInfo = () => {
      userInfo.value = {}
      cartStore.clearCart()
    }

    const token = computed(() => userInfo.value.token)

    return {
      userInfo,
      getUserInfo,
      token,
      clearUserInfo
    }
  },
  {
    persist: true
  }
)
