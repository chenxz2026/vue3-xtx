<script setup>
import { watch, ref, defineProps } from 'vue'
import { useMouseInElement } from '@vueuse/core'

defineProps({
  imageList: {
    type: Array,
    default: () => []
  }
})

const realIndex = ref(0)

const middleRef = ref(null)
const { elementX, elementY, isOutside } = useMouseInElement(middleRef)
const x = ref(0)
const bx = ref(0)
const y = ref(0)
const by = ref(0)

watch([elementX, elementY, isOutside], () => {
  if (isOutside.value) return

  if (elementX.value > 100 && elementX.value < 300) {
    x.value = elementX.value - 100
  }
  if (elementX.value < 100) {
    x.value = 0
  }
  if (elementX.value > 300) {
    x.value = 200
  }
  if (elementY.value > 100 && elementY.value < 300) {
    y.value = elementY.value - 100
  }
  if (elementY.value < 100) {
    y.value = 0
  }
  if (elementY.value > 300) {
    y.value = 200
  }

  bx.value = -2 * x.value
  by.value = -2 * y.value
})
</script>

<template>
  <div class="goods-image" v-if="imageList.length > 0">
    <!-- 主图 -->
    <div class="middle" ref="middleRef">
      <img :src="imageList[realIndex]" alt="" />
      <div
        v-show="!isOutside"
        class="layer"
        :style="{ left: `${x}px`, top: `${y}px` }"
      ></div>
    </div>
    <!-- 小图--侧边预览 -->
    <ul class="small">
      <li
        v-for="(imgurl, i) in imageList"
        :key="i"
        @mouseenter="realIndex = i"
        :class="{ active: realIndex === i }"
      >
        <img :src="imgurl" />
      </li>
    </ul>
    <!-- 大图 -->
    <div
      class="large"
      v-show="!isOutside"
      :style="{
        backgroundImage: `url(${imageList[realIndex]})`,
        backgroundPositionX: `${bx}px`,
        backgroundPositionY: `${by}px`
      }"
    ></div>
  </div>
</template>

<style scoped lang="scss">
.goods-image {
  width: 480px;
  height: 400px;
  position: relative;
  display: flex;

  .middle {
    width: 400px;
    height: 400px;
    background-color: #f5f5f5;
    position: relative;
    cursor: move;

    .layer {
      position: absolute;
      width: 200px;
      height: 200px;
      background: rgba(0, 0, 0, 0.2);
    }

    img {
      background: none;
    }
  }

  .small {
    width: 80px;

    li {
      box-sizing: border-box;
      width: 68px;
      height: 69px;
      margin-left: 12px;
      margin-bottom: 12px;
      cursor: pointer;
      transition: all 0.2s;

      img {
        display: block;
        background: none;
        object-fit: cover;
      }

      &.active {
        border: 2px solid $xtxColor;
      }
    }
  }

  .large {
    position: absolute;
    z-index: 99;
    top: 0;
    left: 412px;
    width: 400px;
    height: 400px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    background-size: 800px 800px;
    background-repeat: no-repeat;
    background-color: #f8f8f8;
  }
}
</style>
