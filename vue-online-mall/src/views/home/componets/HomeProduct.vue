<script setup>
import { ArrowRight } from '@element-plus/icons-vue'
import GoodItem from '@/components/GoodItem.vue'
import HomePanel from './HomePanel.vue'
import { ref } from 'vue'
import { getHomeGoods } from '@/apis/home'

const goods = ref([])
const getGoods = async () => {
  const {
    data: { result }
  } = await getHomeGoods()
  goods.value = result
}

getGoods()
</script>

<template>
  <div class="home-goods">
    <div class="container">
      <HomePanel
        v-for="good in goods"
        :key="good"
        :title="good.name"
        subtitle=""
      >
        <template #head>
          <div class="head">
            <ul class="head-list">
              <li v-for="child in good.children.splice(0, 4)" :key="child.id">
                {{ child.name }}
              </li>
            </ul>
            <div class="arrow">
              查看全部<el-icon><ArrowRight /></el-icon>
            </div>
          </div>
        </template>
        <template #main>
          <div class="box">
            <div class="left">
              <img v-img-lazy="good.picture" alt="" />
              <strong class="label">
                <span class="one">{{ good.name }}馆</span>
                <span class="two">{{ good.saleInfo }}</span>
              </strong>
            </div>
            <div class="right">
              <ul class="list">
                <li v-for="item in good.goods" :key="item.id">
                  <GoodItem :item="item" />
                </li>
              </ul>
            </div>
          </div>
        </template>
      </HomePanel>
    </div>
  </div>
</template>

<style scoped lang="scss">
.home-goods {
  background-color: #fff;
  padding: 15px 0;
}

.head {
  display: flex;
  align-items: center;
  .head-list {
    display: flex;
    align-items: center;
    gap: 15px;
    font-size: 16px;

    li {
      padding: 5px 10px;
      border-radius: 20px;
      transition: all 0.2s;

      &:hover {
        color: #fff;
        background-color: $xtxColor;
      }
    }
  }

  .arrow {
    font-size: 16px;
    color: #999;
    margin-left: 60px;

    .el-icon {
      vertical-align: middle;
      margin-left: 3px;
    }

    &:hover {
      color: $xtxColor;
    }
  }
}

.box {
  display: flex;
  .left {
    width: 240px;
    height: 610px;
    margin-right: 10px;
    position: relative;

    .label {
      height: 76px;
      line-height: 76px;
      position: absolute;
      bottom: 50%;
      transform: translateY(50%);
      left: 0;
      width: 100%;
      color: #fff;
      font-size: 18px;
      font-weight: 500;
      display: flex;
      align-items: center;
      text-align: center;

      .one {
        height: 100%;
        width: 76px;
        background-color: rgba(0, 0, 0, 0.9);
      }
      .two {
        height: 100%;
        flex: 1;
        background-color: rgba(0, 0, 0, 0.7);
      }
    }

    img {
      width: 100%;
      height: 100%;
      vertical-align: middle;
      object-fit: cover;
    }
  }

  .right {
    .list {
      width: 990px;
      height: 610px;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
    }
  }
}
</style>
