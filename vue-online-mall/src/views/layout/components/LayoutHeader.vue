<script setup>
import { Close } from '@element-plus/icons-vue'
import { ref } from 'vue'
import { useLayoutStore, useCartStore } from '@/stores'

const layoutStore = useLayoutStore()
const cartStore = useCartStore()
const activeList = ref(null)
</script>

<template>
  <div class="layout-header">
    <div class="container">
      <h1 class="logo"><RouterLink to="/">小兔鲜</RouterLink></h1>
      <ul class="layout-header-nav">
        <li><router-link to="/">首页</router-link></li>
        <li
          @mouseenter="activeList = item"
          @mouseleave="activeList = null"
          v-for="item in layoutStore.categoryList"
          :key="item.id"
          class="li-hover"
        >
          <!-- 引号里面带引号 -->
          <RouterLink :to="`/category/${item.id}`">
            {{ item.name }}
          </RouterLink>
        </li>
      </ul>
      <div class="search">
        <i class="iconfont icon-sousu"></i>
        <input type="text" placeholder="搜一搜" />
      </div>
      <div class="cart">
        <RouterLink to="/cartlist">
          <i class="iconfont icon-gouwuche"></i>
          <em>{{ cartStore.cartList.length }}</em></RouterLink
        >
        <div class="layer" v-if="!$route.fullPath.includes('/cartlist')">
          <div class="list" v-if="cartStore.cartList.length > 0">
            <div class="item" v-for="item in cartStore.cartList" :key="item.id">
              <RouterLink :to="`/detail/${item.id}`">
                <img :src="item.picture" />
                <div class="info">
                  <p class="name ellipsis-2">{{ item.name }}</p>
                  <div class="sku ellipsis">{{ item.attrsText }}</div>
                </div>
                <div class="right">
                  <div class="price">¥{{ Number(item.price).toFixed(2) }}</div>
                  <div class="num">×{{ item.count }}</div>
                </div>
              </RouterLink>
              <el-icon @click="cartStore.delCart(item.id)"><Close /></el-icon>
            </div>
          </div>
          <div class="footer" v-if="cartStore.cartList.length > 0">
            <div class="total">
              <p>共 {{ cartStore.totalCount }} 件商品</p>
              <p>¥{{ cartStore.totalPrice.toFixed(2) }}</p>
            </div>
            <button @click="$router.push('/cartlist')">去购物车结算</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.layout-header {
  background-color: #fff;
  .container {
    display: flex;
    align-items: center;
    position: relative;
  }

  .logo {
    width: 200px;
    a {
      background: url('@/assets/images/logo.png') no-repeat center 18px /
        contain;
      display: block;
      width: 100%;
      height: 132px;
      text-indent: -999px;
    }
  }

  .layout-header-nav {
    display: flex;
    // justify-content: space-around;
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

  .search {
    display: flex;
    width: 170px;
    height: 32px;
    line-height: 32px;
    border-bottom: 1px solid #e7e7e7;
    i {
      font-size: 18px;
      margin-right: 5px;
    }
    input {
      width: 140px;
      padding-left: 5px;
      color: #666;
    }
  }

  .cart {
    width: 50px;
    margin-left: 5px;
    position: relative;

    a {
      position: relative;
      i {
        font-size: 22px;
        font-weight: 500;
        // ✨ 变粗黑魔法：利用文字描边，0.5px 可以根据需要调整，currentColor 表示跟随字体颜色
        -webkit-text-stroke: 0.8px currentColor;
      }

      em {
        position: absolute;
        top: -10px;
        right: -10px;
        background-color: #e26237;
        color: #fff;
        border-radius: 50%;
        font-size: 12px;
        width: 18px;
        height: 18px;
        line-height: 18px;
        text-align: center;
      }
    }

    &:hover {
      .layer {
        opacity: 1;
        transform: none;
      }
    }

    .layer {
      &:hover {
        opacity: 1;
        transform: none;
      }
      z-index: 800;
      opacity: 0;
      transition: all 0.4s 0.2s;
      // 只是y方向上放大
      transform: translateY(-200px) scaleY(0);
      width: 400px;
      height: 400px;
      position: absolute;
      top: 50px;
      right: 0px;
      box-shadow: rgba(0, 0, 0, 0.2) 0px 0px 10px;
      background: #fff;
      padding-top: 10px;

      &::before {
        margin-right: 10px;
        z-index: 801;
        content: '';
        position: absolute;
        top: -10px;
        right: 14px;
        width: 20px;
        height: 20px;
        transform: scaleX(0.6) rotate(45deg);
        background: rgb(255, 255, 255);
        box-shadow: rgba(0, 0, 0, 0.1) -3px -3px 5px;
      }

      .list {
        height: 310px;
        padding: 0 10px;
        overflow-y: scroll;

        .item {
          position: relative;
          border-bottom: 1px solid rgb(245, 245, 245);
          padding: 10px 0;

          a {
            display: flex;
            align-items: center;
            img {
              width: 80px;
              height: 80px;
            }
            .info {
              width: 200px;
              padding: 0 10px;

              .name {
                color: #333;
                font-size: 16px;
              }
              .sku {
                margin-top: 10px;
                color: #999;
              }
            }
            .right {
              width: 100px;
              padding-right: 20px;
              text-align: center;

              .price {
                font-size: 16px;
                color: $priceColor;
              }

              .num {
                color: #999;
                font-size: 16px;
                margin-top: 5px;
              }
            }
          }

          .el-icon {
            position: absolute;
            bottom: 38px;
            right: 0;
            opacity: 0;
            color: rgb(102, 102, 102);
            transition: all 0.3s 0.1s;

            &:hover {
              color: $xtxColor;
            }
          }

          &:hover {
            .el-icon {
              opacity: 1;
            }
          }
        }
      }

      .footer {
        position: absolute;
        left: 0;
        bottom: 0;
        width: 100%;
        height: 70px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px;
        background-color: rgb(248, 248, 248);

        .total {
          padding-left: 10px;
          color: rgb(153, 153, 153);

          p {
            &:last-child {
              font-size: 18px;
              color: rgb(207, 68, 68);
            }
          }
        }

        button {
          outline: none;
          color: $xtxColor;
          border: 1px solid $xtxColor;
          background: rgb(230, 250, 246);
          height: 50px;
          width: 150px;
          font-size: 16px;
        }
      }
    }
  }
}
</style>
