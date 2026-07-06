<script setup>
import { ArrowRight } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
const router = useRouter()
defineProps({
  item: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="good-item" @click="router.push(`/detail/${item.id}`)">
    <img :src="item.picture" alt="" />
    <p class="name ellipsis-2">{{ item.name }}</p>
    <p class="desc ellipsis">{{ item.desc }}</p>
    <p class="price">¥{{ item.price }}</p>

    <div class="show">
      <div class="title">找相似</div>
      <div class="line"></div>
      <div class="content">
        发现更多宝贝<el-icon><ArrowRight /></el-icon>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.good-item {
  width: 240px;
  height: 300px;
  padding: 10px 30px;
  transition: all 0.5s;
  overflow: hidden;
  border: 1px solid transparent;
  position: relative;

  &:hover {
    border: 1px solid $xtxColor;

    .show {
      transform: translateY(0);
    }
  }

  .show {
    transition: all 0.5s ease;
    transform: translateY(100px);
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 100px;
    background-color: $xtxColor;
    color: #fff;
    text-align: center;
    padding: 15px 50px;

    .title {
      font-size: 18px;
    }

    .line {
      height: 0.5px;
      background-color: #fff;
      margin: 12px 0 8px;
    }

    .el-icon {
      vertical-align: middle;
      margin-left: 2px;
    }
  }

  img {
    display: block;
    width: 160px;
    height: 160px;
    object-fit: cover;
    margin: 0 auto;
  }

  .name {
    font-size: 16px;
    margin-top: 6px;
    max-width: 200px;
  }

  .desc {
    font-size: 16px;
    height: 22px;
    color: #666;
    margin-top: 6px;
  }

  .price {
    color: $priceColor;
    font-size: 20px;
    margin-top: 10px;
  }
}
</style>
