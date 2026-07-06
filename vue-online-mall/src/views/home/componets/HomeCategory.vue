<script setup>
import { useLayoutStore } from '@/stores'

const layoutStore = useLayoutStore()
</script>

<template>
  <div class="home-category">
    <ul class="menu">
      <li v-for="item in layoutStore.categoryList" :key="item.id">
        <router-link :to="`/category/${item.id}`">{{ item.name }}</router-link>
        <router-link
          :to="`/category/sub/${i.id}`"
          v-for="i in item.children.splice(0, 2)"
          :key="i.id"
          >{{ i.name }}
        </router-link>
        <div class="layer">
          <h4>分类推荐<small>根据您的购买或浏览记录</small></h4>
          <ul>
            <li
              v-for="i in item.goods"
              :key="i.id"
              @click="$router.push(`/detail/${i.id}`)"
            >
              <img :src="i.picture" alt="" />
              <div class="info">
                <p class="name ellipsis-2">{{ i.name }}</p>
                <p class="desc ellipsis">{{ i.desc }}</p>
                <p class="price"><i>¥</i>{{ i.price }}</p>
              </div>
            </li>
          </ul>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
.home-category {
  width: 250px;
  height: 500px;
  background-color: rgba(0, 0, 0, 0.8);
  position: relative;
  z-index: 99;
  padding: 15px 0px;
}

.menu {
  li {
    padding-left: 40px;
    height: 50px;
    line-height: 50px;

    a {
      margin-right: 4px;
      color: #fff;
      font-size: 14px;

      &:first-child {
        font-size: 16px;
        margin-right: 6px;
      }
    }

    &:hover {
      .layer {
        display: block !important;
      }
      background-color: $xtxColor;
    }
  }
}

.layer {
  width: 990px;
  height: 500px;
  display: none;
  position: absolute;
  z-index: 99;
  top: 0;
  left: 250px;
  background-color: rgba(255, 255, 255, 0.8);
  padding: 0 15px;

  h4 {
    font-size: 20px;
    font-weight: normal;
    line-height: 80px;

    small {
      font-size: 16px;
      color: #666;
      margin-left: 10px;
    }
  }

  ul {
    display: flex;
    gap: 15px;
    flex-wrap: wrap;

    li {
      width: 310px;
      height: 120px;
      display: flex;
      align-items: center;
      border: 1px solid #eee;
      border-radius: 4px;
      background-color: #fff;
      padding: 10px;

      img {
        height: 95px;
        width: 95px;
        margin-right: 5px;
      }

      .info {
        padding-left: 10px;
        line-height: 24px;
        text-align: left;
        max-width: 190px;

        .name {
          font-size: 16px;
          color: #666;
          &.ellipsis-2 {
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            line-clamp: 2;
            overflow: hidden;
            text-overflow: ellipsis;
          }
        }

        .desc {
          color: #999;
          &.ellipsis {
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 1;
            line-clamp: 1;
            overflow: hidden;
            text-overflow: ellipsis;
          }
        }

        .price {
          font-size: 22px;
          color: $priceColor;

          i {
            font-size: 16px;
          }
        }
      }

      &:hover {
        background: #e3f9f4;
      }
    }
  }

  &:hover {
    display: block;
  }
}
</style>
