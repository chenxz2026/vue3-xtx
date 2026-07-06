import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { useUserStore } from './user'
import {
  updateCartApi,
  delCartApi,
  getCartListApi,
  addCartApi
} from '@/apis/cart'

export const useCartStore = defineStore(
  'cart',
  () => {
    //state
    const cartList = ref([])
    const userStore = useUserStore()
    const isLogin = computed(() => userStore.userInfo.token)
    //action
    const reCartList = async () => {
      const res = await getCartListApi()
      cartList.value = res.data.result
    }
    //1.接口购物车
    //2.本地购物车
    const addCart = async (goods) => {
      const { skuId, count } = goods
      if (isLogin.value) {
        await addCartApi({ skuId, count })
        await reCartList()
      } else {
        //1.已添加则数量加1
        //2.不存在则添加
        const existItem = cartList.value.find(
          (item) => goods.skuId === item.skuId
        ) //find是浅拷贝
        if (existItem) {
          existItem.count += goods.count
        } else {
          cartList.value.push(goods)
        }
      }
    }
    //删除item
    const delCart = async (id) => {
      if (isLogin.value) {
        await delCartApi([id])
        await reCartList()
      } else {
        const index = cartList.value.findIndex((item) => item.id === id)
        if (index > -1) {
          cartList.value.splice(index, 1)
        }
      }
    }
    //清空购物车
    const clearCart = async () => {
      cartList.value = []
    }

    //统计数据
    //总数量
    const totalCount = computed(() => {
      return cartList.value.reduce((count, item) => count + item.count, 0)
    })
    //总价
    const totalPrice = computed(() => {
      return cartList.value.reduce(
        (amount, item) => amount + item.count * item.price,
        0
      )
    })
    //已选数量
    const selectedCount = computed(() => {
      return cartList.value
        .filter((item) => item.selected)
        .reduce((count, item) => count + item.count, 0)
    })
    //已选总价
    const selectedPrice = computed(() => {
      return cartList.value
        .filter((item) => item.selected)
        .reduce((amount, item) => amount + item.count * item.price, 0)
    })
    //是否全选
    const isAllSelected = computed({
      get() {
        return (
          cartList.value.every((item) => item.selected) &&
          cartList.value.length > 0
        )
      },
      set(value) {
        cartList.value.forEach((item) => {
          item.selected = value
        })
      }
    })

    //更新数量 或者选中状态
    const updateCart = async (skuId, { selected, count }) => {
      if (isLogin.value) {
        // 1. 已登录：调用 PUT 接口
        await updateCartApi(skuId, { selected, count })
        // 2. 更新完后端后，重新拉取最新的购物车列表，保持本地和后端完全同步
        await reCartList()
      } else {
        // 3. 未登录：直接修改本地 Pinia 中的数据（v-model 其实已经改了，这里做个兜底或不处理都行）
        const item = cartList.value.find((item) => item.skuId === skuId)
        if (item) {
          if (selected !== undefined) item.selected = selected
          if (count !== undefined) item.count = count
        }
      }
    }

    return {
      cartList,
      addCart,
      delCart,
      clearCart,
      totalCount,
      totalPrice,
      selectedCount,
      selectedPrice,
      isAllSelected,
      reCartList,
      updateCart
    }
  },
  {
    persist: true
  }
)
