<script setup>
import { defineProps } from 'vue'

defineProps({
  title: {
    type: String,
    default: '主标题'
  },
  subtitle: {
    type: String,
    default: '副标题'
  }
})
</script>

<template>
  <div class="home-panel">
    <div class="head">
      <h4>
        {{ title }} <small>{{ subtitle }}</small>
      </h4>
      <slot name="head"></slot>
    </div>
    <!-- 主题部分 -->
    <slot name="main"></slot>
  </div>
</template>

<style scoped lang="scss">
.head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding: 40px 0;

  h4 {
    flex: 1;
    font-size: 32px;
    font-weight: normal;
    margin-left: 6px;
    height: 35px;
    line-height: 35px;

    small {
      font-size: 16px;
      color: #999;
      margin-left: 10px;
    }
  }
}
</style>
