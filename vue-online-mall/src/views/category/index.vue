<script setup>
import { ArrowRight } from '@element-plus/icons-vue'
import GoodItem from '@/components/GoodItemNew.vue'
import { onBeforeRouteUpdate, useRoute } from 'vue-router'
import { onMounted, ref } from 'vue'
import { getBannerApi } from '@/apis/home'
import { getCategoryAPI } from '@/apis/category'

const route = useRoute()

const categoryList = ref({})
const getCategories = async (id = route.params.id) => {
  const res = await getCategoryAPI(id)
  categoryList.value = res.data.result
}
onBeforeRouteUpdate((to) => {
  getCategories(to.params.id)
})

//轮播图
const banners = ref([])
const getBanners = async () => {
  const res = await getBannerApi()
  banners.value = res.data.result
}

onMounted(() => {
  getBanners()
  getCategories()
})
</script>

<template>
  <div class="category">
    <div class="container">
      <!-- 1.面包屑 -->
      <div class="top-category">
        <el-breadcrumb :separator-icon="ArrowRight">
          <el-breadcrumb-item to="/">首页</el-breadcrumb-item>
          <el-breadcrumb-item>{{ categoryList.name }} </el-breadcrumb-item>
        </el-breadcrumb>
      </div>
      <!-- 2.轮播图 -->
      <div class="category-banner">
        <el-carousel height="500px">
          <el-carousel-item v-for="item in banners" :key="item.id">
            <img :src="item.imgUrl" class="banner-img" />
          </el-carousel-item>
        </el-carousel>
      </div>
      <!-- 3.二级分类 -->
      <div class="category-children">
        <h3>全部分类</h3>
        <ul>
          <li v-for="child in categoryList.children" :key="child.id">
            <RouterLink :to="`/category/sub/${child.id}`">
              <img v-img-lazy="child.picture" alt="" />
              <p>{{ child.name }}</p>
            </RouterLink>
          </li>
        </ul>
      </div>
      <!-- 4. 商品列表 -->
      <div
        class="category-goods"
        v-for="child in categoryList.children"
        :key="child.id"
      >
        <div class="head">
          <h4>- {{ child.name }} -</h4>
          <div class="desc">温暖柔软, 品质之选</div>
          <RouterLink :to="`/category/sub/${child.id}`">
            查看全部<el-icon><ArrowRight /></el-icon>
          </RouterLink>
        </div>
        <div class="main">
          <GoodItem v-for="good in child.goods" :key="good.id" :item="good" />
        </div>
      </div>
      <!-- 5.回到顶部 -->
      <div class="back-to-top">
        <el-backtop :right="15" :bottom="30" :visibility-height="1200" />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.top-category {
  padding: 30px 15px;
}

// 轮播图
.category-banner {
  position: relative;
  :deep(.el-carousel__indicators--horizontal) {
    bottom: 22px;
  }
  :deep(.el-carousel__indicator--horizontal) {
    padding: 12px 8px; // 圆圈变大了，间距稍微再拉开一点点，比例才协调
  }
  :deep(.el-carousel__indicator--horizontal .el-carousel__button) {
    width: 12px; // 🚀 整体放大到 12px
    height: 12px; // 🚀 整体放大到 12px
    background-color: rgba(
      255,
      255,
      255,
      0.35
    ); // 稍微带点透明度的白，如果背景太亮可以改成 rgba(0, 0, 0, 0.15)
    border: 1px solid rgba(0, 0, 0, 0.05);
    border-radius: 50%;
    opacity: 1;
    // 只有颜色和阴影做过渡
    transition:
      background-color 0.3s ease,
      box-shadow 0.3s ease,
      border-color 0.3s ease;
  }
  :deep(.el-carousel__indicator--horizontal.is-active .el-carousel__button) {
    width: 12px; // 🚀 坚决保持 12px，绝不放大！
    height: 12px; // 🚀 坚决保持 12px，绝不发生物理形变！
    background-color: $xtxColor; // 核心亮起饱满的 #27ba9b
    border-color: transparent;
    box-shadow:
      0 0 6px rgba($xtxColor, 0.7),
      0 0 16px rgba($xtxColor, 0.4);
  }
  :deep(
    .el-carousel__indicator--horizontal:not(.is-active):hover
      .el-carousel__button
  ) {
    background-color: rgba(255, 255, 255, 0.6);
  }
}

//全部分类
.category-children {
  background-color: #fff;
  margin-top: 20px;

  h3 {
    color: #666;
    font-size: 28px;
    text-align: center;
    line-height: 100px;
    font-weight: 400;
  }

  ul {
    display: flex;
    padding: 0 32px;
    flex-wrap: wrap;
    min-height: 160px;

    li {
      width: 168px;
      height: 160px;

      &:hover {
        a p {
          color: $xtxColor;
        }
      }
    }

    a {
      display: block;
      text-align: center;
      font-size: 16px;

      img {
        width: 100px;
        height: 100px;
        background: none;
      }

      p {
        line-height: 40px;
        color: #666;
      }
    }
  }
}

// children商品
.category-goods {
  background-color: #fff;
  margin-top: 20px;
  position: relative;

  .head {
    text-align: center;

    h4 {
      font-size: 28px;
      color: #666;
      font-weight: 400;
      line-height: 100px;
    }

    .desc {
      position: relative;
      font-size: 20px;
      color: #999;
      top: -20px;
    }

    a {
      position: absolute;
      right: 20px;
      top: 20px;
      font-size: 16px;
      margin-right: 5px;
      color: #999;
      .el-icon {
        vertical-align: middle;
      }

      &:hover {
        color: $xtxColor;
      }
    }
  }

  .main {
    display: flex;
    padding: 0 65px 30px;
  }

  &:nth-last-child(1) {
    margin-bottom: 20px;
  }
}
</style>
