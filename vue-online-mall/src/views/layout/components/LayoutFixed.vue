<script setup>
import { useScroll } from '@vueuse/core'
import { useLayoutStore } from '@/stores'
import LayoutHover from './LayoutHover.vue'
import { ref } from 'vue'

const activeList = ref(null)

const { y } = useScroll(window) //处理滚动距离
const layoutStore = useLayoutStore()
</script>

<template>
  <div
    class="layout-header-fixed"
    :class="{ show: y > 78 }"
    @mouseleave="activeList = null"
  >
    <div class="container">
      <h1 class="logo"><router-link to="/">小兔鲜</router-link></h1>
      <ul class="layout-header-nav">
        <li><router-link to="/">首页</router-link></li>
        <li
          @mouseenter="activeList = item"
          v-for="item in layoutStore.categoryList"
          :key="item.id"
          class="li-hover"
        >
          <router-link :to="`/category/${item.id}`">
            {{ item.name }}
          </router-link>
        </li>
      </ul>
      <div class="add">
        <router-link to="/">品牌</router-link>
        <router-link to="/">专题</router-link>
      </div>
      <LayoutHover
        v-if="activeList"
        :list="activeList ? activeList : {}"
        class="hover-panel"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.layout-header-fixed {
  position: fixed;
  z-index: 999;
  top: 0;
  left: 0;
  right: 0;
  background-color: #fff;
  transform: translateY(-100%);
  opacity: 0;
  transition: all 0.3s linear;
  height: 80px;
  border-bottom: 1px solid #e4e4e4;
  &.show {
    transform: translateY(0);
    opacity: 1;
  }

  .container {
    display: flex;
    align-items: center;
    position: relative;
  }

  &:has(.li-hover:hover) {
    .hover-panel {
      opacity: 1;
      transform: translateY(100%);
    }
  }

  .logo {
    width: 200px;
    a {
      background: url('@/assets/images/logo.png') no-repeat center 2px / contain;
      background-size: 160px auto; //宽度160px 高度等比例缩放
      display: block;
      width: 100%;
      height: 80px;
      text-indent: -999px;
    }
  }

  .layout-header-nav {
    display: flex;
    justify-content: space-around;
    width: 820px;
    padding-left: 40px;
    li {
      margin-right: 40px;
      width: 38px;
      text-align: center;
      a {
        font-size: 16px;
        line-height: 32px;
        height: 32px;
        display: inline-block;
        &:hover {
          color: $xtxColor;
          border-bottom: 1px solid $xtxColor;
        }
      }
      //router-link .active
      .router-link-exact-active {
        color: $xtxColor;
        border-bottom: 1px solid $xtxColor;
      }
    }
  }
}

.add {
  // width: 220px;
  display: flex;
  text-align: center;
  padding-left: 40px;
  border-left: 2px solid #27ba9b;
  a {
    display: block;
    margin-right: 40px;
    padding-bottom: 5px;
    font-size: 16px;
    line-height: 1;

    &:hover {
      color: $xtxColor;
      border-bottom: 1px solid $xtxColor;
    }
  }
  // .router-link-exact-active {
  //   color: $xtxColor;
  //   border-bottom: 1px solid $xtxColor;
  // }
}
</style>
