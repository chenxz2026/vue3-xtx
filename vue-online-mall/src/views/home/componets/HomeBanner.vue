<script setup>
import { getBannerApi } from '@/apis/home'
import { onMounted, ref } from 'vue'

const banners = ref([])
const getBanners = async () => {
  const res = await getBannerApi()
  banners.value = res.data.result
}
onMounted(() => {
  getBanners()
})
</script>

<template>
  <div class="home-banner">
    <!-- type="card" 就是宫崎骏网站 -->
    <el-carousel height="500px">
      <el-carousel-item v-for="item in banners" :key="item.id">
        <img :src="item.imgUrl" class="banner-img" />
      </el-carousel-item>
    </el-carousel>
  </div>
</template>

<style scoped lang="scss">
.home-banner {
  position: absolute;
  z-index: 98;
  top: 0;
  left: 0;
  right: 0;
}
</style>
