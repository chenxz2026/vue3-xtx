<script setup>
import { onMounted, ref } from 'vue'
import { getHomeNew } from '@/apis/home'
import { ArrowRight } from '@element-plus/icons-vue'
import HomePanel from './HomePanel.vue'

const newProducts = ref([])
const getNewProducts = async () => {
  const {
    data: { result }
  } = await getHomeNew()
  newProducts.value = result
}

onMounted(() => getNewProducts())
</script>

<template>
  <div class="home-new">
    <div class="container">
      <HomePanel title="新鲜好物" subtitle="新鲜出炉 品质保证">
        <template #head>
          <div class="arrow">
            查看全部<el-icon><ArrowRight /></el-icon>
          </div>
        </template>
        <template #main>
          <ul class="new-products">
            <li v-for="item in newProducts" :key="item.id">
              <RouterLink :to="`/detail/${item.id}`">
                <img v-img-lazy="item.picture" />
                <p class="name ellipsis">{{ item.name }}</p>
                <p class="price">¥{{ item.price }}</p>
              </RouterLink>
            </li>
          </ul>
        </template>
      </HomePanel>
    </div>
  </div>
</template>

<style scoped lang="scss">
.home-new {
  background-color: #fff;
  padding-top: 15px;

  .arrow {
    font-size: 16px;
    color: #999;

    .el-icon {
      vertical-align: middle;
      margin-left: 3px;
    }

    &:hover {
      color: $xtxColor;
    }
  }

  .new-products {
    display: flex;
    justify-content: space-between;
    height: 406px;

    li {
      width: 306px;
      height: 406px;
      background-color: #f0f9f4;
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

      .price {
        color: $priceColor;
        font-size: 20px;
      }
    }
  }
}
</style>
