<script setup>
import HomeBanner from './componets/HomeBanner.vue'
import HomeCategory from './componets/HomeCategory.vue'
import HomeNew from './componets/HomeNew.vue'
import HomeHot from './componets/HomeHot.vue'
import HomeBrand from './componets/HomeBrand.vue'
import HomeProduct from './componets/HomeProduct.vue'
</script>

<template>
  <div class="container">
    <HomeCategory />
    <HomeBanner />
  </div>
  <HomeNew />
  <HomeHot />
  <HomeBrand />
  <HomeProduct />
</template>

<style lang="scss" scoped>
.container {
  height: 500px;
  position: relative;
}
</style>
