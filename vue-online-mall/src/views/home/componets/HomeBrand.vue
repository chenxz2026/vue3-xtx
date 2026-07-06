<script setup>
import { ArrowLeft, ArrowRight } from '@element-plus/icons-vue'
import { onMounted, ref } from 'vue'
import { getHomeBrand } from '@/apis/home'
import HomePanel from './HomePanel.vue'

const productsHot = ref([])
const getProductsHot = async () => {
  const {
    data: { result }
  } = await getHomeBrand()
  productsHot.value = result
}

onMounted(() => getProductsHot())

const ulRef = ref()
const leftActive = ref(false)
const rightActive = ref(true)

const handleRightClick = () => {
  leftActive.value = true
  rightActive.value = false
  ulRef.value.style.transform = 'translateX(-1240px)'
}
const handleleftClick = () => {
  leftActive.value = false
  rightActive.value = true
  ulRef.value.style.transform = 'translateX(0)'
}
</script>

<template>
  <div class="home-brand">
    <div class="container">
      <HomePanel title="热门品牌" subtitle="国际经典 品质保证">
        <template #head>
          <div
            class="left"
            :class="{ active: leftActive, disabled: rightActive }"
            @click="handleleftClick"
          >
            <el-icon><ArrowLeft /></el-icon>
          </div>
          <div
            class="right"
            :class="{ active: rightActive, disabled: leftActive }"
            @click="handleRightClick"
          >
            <el-icon><ArrowRight /></el-icon>
          </div>
        </template>
        <template #main>
          <div class="box">
            <ul class="new-products" ref="ulRef">
              <li v-for="item in productsHot" :key="item.id">
                <img v-img-lazy="item.picture" />
              </li>
            </ul>
          </div>
        </template>
      </HomePanel>
    </div>
  </div>
</template>

<style scoped lang="scss">
.right,
.left {
  width: 20px;
  height: 20px;
  line-height: 20px;
  text-align: center;
  color: #fff;
  background-color: #ccc;
  margin-right: 5px;
  &.active {
    background-color: $xtxColor;
    cursor: pointer;
  }
  &.disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
}

.home-brand {
  background-color: #f5f5f5;
  padding-bottom: 30px;

  .box {
    width: 1240px;
    overflow: hidden;
  }

  .new-products {
    width: 200%;
    display: flex;
    justify-content: space-between;
    height: 305px;
    transition: transform 1.5s cubic-bezier(0.16, 1, 0.3, 1);

    // 💡 性能优化：告诉浏览器这个元素要动，提前开启硬件加速，防止动画卡顿掉帧
    will-change: transform;

    li {
      width: 240px;
      height: 305px;
      transition: all 0.5s;

      img {
        width: 240px;
        height: 305px;
        vertical-align: middle; //消除底部空白, 等价于display:block
      }

      p {
        margin: 0 auto;
        font-size: 22px;
        padding-top: 12px;
        text-align: center;
        max-width: 280px;
      }

      .desc {
        font-size: 18px;
        color: #999;
      }
    }
  }
}
</style>
