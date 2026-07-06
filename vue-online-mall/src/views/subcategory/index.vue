<script setup>
import GoodItem from '@/components/GoodItemNew.vue'
import { getSubCategoryGoodsAPI, getSubCategoryAPI } from '@/apis/category'
import { onBeforeRouteUpdate, useRoute } from 'vue-router'
import { ArrowRight } from '@element-plus/icons-vue'
import { onMounted, ref } from 'vue'

const route = useRoute()

//面包屑
const subList = ref({})
const getSubList = async (id = route.params.id) => {
  const res = await getSubCategoryAPI(id)
  subList.value = res.data.result
}
getSubList()

//main 商品列表
const goodsList = ref([])
const apiData = ref({
  categoryId: route.params.id,
  page: 1,
  pageSize: 20,
  sortField: 'publishTime'
})

const getGoodsList = async () => {
  const res = await getSubCategoryGoodsAPI(apiData.value)
  goodsList.value = res.data.result.items
}
onMounted(() => getGoodsList())
//解决name改变时触发
const handleClick = () => {
  apiData.page = 1
  getGoodsList()
}
//无限加载 ----重点
const disable = ref(false)
const load = async () => {
  apiData.value.page++
  const res = await getSubCategoryGoodsAPI(apiData.value)
  goodsList.value = [...goodsList.value, ...res.data.result.items]
  if (res.data.result.items.length === 0) {
    // 没有更多数据了
    disable.value = true
  }
}
//取消部分组件复用 vue-router特性
onBeforeRouteUpdate((to) => {
  getSubList(to.params.id)
  apiData.value.categoryId = to.params.id
  apiData.value.page = 1
  getGoodsList()
})
</script>

<template>
  <div class="sub-category">
    <div class="container">
      <!-- 面包屑 -->
      <div class="top-category">
        <el-breadcrumb :separator-icon="ArrowRight">
          <el-breadcrumb-item to="/">首页</el-breadcrumb-item>
          <el-breadcrumb-item :to="`/category/${subList.parentId}`">
            {{ subList.parentName }}
          </el-breadcrumb-item>
          <el-breadcrumb-item>{{ subList.name }}</el-breadcrumb-item>
        </el-breadcrumb>
      </div>
      <!-- tab栏切换 -->
      <div class="main">
        <el-tabs
          v-model="apiData.sortField"
          class="demo-tabs"
          @tab-change="handleClick"
        >
          <el-tab-pane label="最新商品" name="publishTime"></el-tab-pane>
          <el-tab-pane label="最高人气" name="orderNum"></el-tab-pane>
          <el-tab-pane label="评论最多" name="evaluateNum"></el-tab-pane>
          <el-tab-pane label="默认排序" name="first"></el-tab-pane>
        </el-tabs>
        <ul
          class="goodsList"
          v-infinite-scroll="load"
          :infinite-scroll-disabled="disable"
        >
          <li v-for="item in goodsList" :key="item.id">
            <GoodItem :item="item" />
          </li>
        </ul>
      </div>
      <!-- backToTop -->
      <el-backtop :right="50" :bottom="50" :visibility-height="2000" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.top-category {
  padding: 30px 15px;
}

.main {
  padding: 30px;
  background-color: #fff;
  margin-bottom: 15px;

  :deep(.el-tabs) {
    // 默认线
    .el-tabs__nav-wrap::after,
    .el-tabs__active-bar {
      position: static !important;
      display: none !important;
      background-color: transparent !important;
    }

    .el-tabs__item {
      height: 30px;
      line-height: 28px;
      padding: 0 20px;
      background-color: #fff;
      color: #999;
      margin-right: 20px;
      border-radius: 2px;
      border: 1px solid rgb(228, 228, 228);
      transition: all 0.3s;
    }

    .is-active {
      background-color: $xtxColor;
      color: #fff;
      border-color: $xtxColor;
    }
  }
}

.goodsList {
  margin-top: 15px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}
</style>
