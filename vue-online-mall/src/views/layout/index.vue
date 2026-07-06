<script setup>
import { useLayoutStore } from '@/stores'
import LayoutNav from './components/LayoutNav.vue'
import LayoutHeader from './components/LayoutHeader.vue'
import LayoutFixed from './components/LayoutFixed.vue'
import LayoutFooter from './components/LayoutFooter.vue'
import { onMounted } from 'vue'

const layoutStore = useLayoutStore()

onMounted(() => {
  layoutStore.getCategoryList()
})
</script>

<template>
  <LayoutNav />
  <LayoutHeader />
  <LayoutFixed />
  <router-view></router-view>
  <!-- <router-view :key="$router.fullPath"></router-view> -->
  <LayoutFooter />
</template>
