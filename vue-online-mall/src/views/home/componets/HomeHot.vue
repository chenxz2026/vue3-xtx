<script setup>
import { onMounted, ref } from 'vue'
import { getHomeHot } from '@/apis/home'
import HomePanel from './HomePanel.vue'

const productsHot = ref([])
const getProductsHot = async () => {
  const {
    data: { result }
  } = await getHomeHot()
  productsHot.value = result
}

onMounted(() => getProductsHot())
</script>

<template>
  <div class="home-recom">
    <div class="container">
      <HomePanel title="人气推荐" subtitle="人气爆款 不容错过">
        <template #main>
          <ul class="new-products">
            <li v-for="item in productsHot" :key="item.id">
              <img v-img-lazy="item.picture" />
              <p class="name ellipsis">{{ item.title }}</p>
              <p class="desc ellipsis">{{ item.alt }}</p>
            </li>
          </ul>
        </template>
      </HomePanel>
    </div>
  </div>
</template>

<style scoped lang="scss">
.home-recom {
  background-color: #fff;
  padding: 30px 0;

  .new-products {
    display: flex;
    justify-content: space-between;
    height: 406px;

    li {
      width: 306px;
      height: 406px;
      transition: all 0.5s;

      &:hover {
        transform: translateY(-3px);
        box-shadow: 0 3px 8px rgba(0 0 0 / 20%);
      }

      img {
        width: 306px;
        height: 306px;
        object-fit: cover;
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
