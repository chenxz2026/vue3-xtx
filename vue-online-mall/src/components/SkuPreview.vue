<script setup>
import { defineProps } from 'vue'
const props = defineProps({
  sku: {
    type: Object
  }
})
</script>

<template>
  <div class="sku-preview">
    <img :src="sku.image" :alt="sku.name" />
    <div class="info">
      <h3 class="name ellipsis-2">{{ sku.name }}</h3>
      <p class="desc ellipsis">{{ sku.attrsText }}</p>
    </div>
    <p class="pay">价格: ¥{{ sku.curPrice?.toFixed(2) }}</p>
    <p class="num">{{ sku.quantity }}</p>
  </div>
</template>

<style scoped lang="scss">
.sku-preview {
  display: flex;
  border-bottom: 1px solid #f5f5f5;
  padding: 10px;
  img {
    width: 70px;
    height: 70px;
    border: 1px solid #f5f5f5;
  }

  .info {
    width: 220px;
    text-align: left;
    padding: 0 10px;
    margin-right: 5px;

    .name {
      font-weight: normal;
      color: #333;
      font-size: 15px;
      margin-bottom: 5px;
    }
    .desc {
      color: #999;
    }
  }

  .pay {
    width: 100px;
    padding: 0 10px;
    margin-right: 5px;
  }

  .num {
    width: 80px;
    padding: 0 10px;
  }
}
</style>
