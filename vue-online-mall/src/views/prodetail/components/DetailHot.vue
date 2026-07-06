<script setup>
import GoodItem from '@/components/GoodItemNew.vue'
defineProps({
  title: {
    type: String,
    default: '24小时热榜'
  },
  list: {
    type: Array,
    default: []
  }
})
</script>

<template>
  <div class="detail-hot">
    <h3>{{ title }}</h3>
    <div class="goods-list">
      <GoodItem :item="item" v-for="item in list" :key="item.id"></GoodItem>
    </div>
  </div>
</template>

<style scoped lang="scss">
.detail-hot {
  margin-bottom: 10px;
  h3 {
    height: 70px;
    line-height: 70px;
    font-size: 18px;
    font-weight: 400;
    color: #fff;
    background-color: #e26237;
    padding-left: 25px;
    margin-bottom: 10px;
  }

  .goods-list {
    :deep(a.good-item) {
      display: block;
      width: 100%;
      margin-bottom: 10px;
      background-color: #fff;

      &:hover {
        transform: translate3d(0px, 0px, 0px);
        box-shadow: rgba(0, 0, 0, 0.2) 0px 3px 8px;
      }
    }
  }
}
</style>
