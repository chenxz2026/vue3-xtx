import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getCategoryApi } from '@/apis/layout'

export const useLayoutStore = defineStore('layout', () => {
  //首页导航
  const categoryList = ref([])
  const getCategoryList = async () => {
    const {
      data: { result }
    } = await getCategoryApi()
    categoryList.value = result
  }

  return {
    categoryList,
    getCategoryList
  }
})
