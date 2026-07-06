<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore, useCartStore } from '@/stores'

const userStore = useUserStore()
const cartStore = useCartStore()
const router = useRouter()

const dialogVisible = ref(false)

const handleCheck = () => {
  if (!userStore.token) {
    dialogVisible.value = true
  } else {
    router.push('/checkout')
  }
}

const handleConfirm = () => {
  router.push('/login')
  dialogVisible.value = false
}
</script>

<template>
  <div class="cart-list">
    <div class="container" v-if="cartStore.cartList.length > 0">
      <!-- 面包屑 -->
      <el-breadcrumb separator=">">
        <el-breadcrumb-item to="/">首页</el-breadcrumb-item>
        <el-breadcrumb-item>购物车</el-breadcrumb-item>
      </el-breadcrumb>

      <!-- main table -->
      <el-table :data="cartStore.cartList" style="width: 100%">
        <el-table-column label="Date" width="120">
          <template #header>
            <el-checkbox v-model="cartStore.isAllSelected" size="large" />
          </template>
          <template #default="scope">
            <el-checkbox
              v-model="scope.row.selected"
              size="large"
              @change="
                (val) => {
                  cartStore.updateCart(scope.row.skuId, { selected: val })
                }
              "
            />
          </template>
        </el-table-column>
        <el-table-column label="商品信息" width="400">
          <template #default="scope">
            <div class="info" @click="$router.push(`/detail/${scope.row.id}`)">
              <img :src="scope.row.picture" alt="" />
              <div>
                <p>{{ scope.row.name }}</p>
                <p style="font-size: 14px; color: #999">
                  {{ scope.row.attrsText }}
                </p>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="单价" width="220">
          <template #default="scope"> &yen;{{ scope.row.price }} </template>
        </el-table-column>
        <el-table-column label="数量" width="180">
          <template #default="scope">
            <el-input-number
              v-model="scope.row.count"
              :min="1"
              :max="10"
              @change="
                (val) => cartStore.updateCart(scope.row.skuId, { count: val })
              "
            />
          </template>
        </el-table-column>
        <el-table-column label="小计" width="180">
          <template #default="scope">
            <p class="totalPrice">
              &yen;{{ (scope.row.price * scope.row.count).toFixed(2) }}
            </p>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="140">
          <template #default="scope">
            <el-button
              type="danger"
              plain
              @click="cartStore.delCart(scope.row.skuId)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 底部总计 -->
      <div class="total-box">
        <p>
          共{{ cartStore.totalCount }}件商品, 已选择{{
            cartStore.selectedCount
          }}件, 总计:&nbsp;<em
            >&yen;{{ cartStore.selectedPrice.toFixed(2) }}</em
          >
        </p>
        <el-button type="primary" size="large" @click="handleCheck">
          去结算
        </el-button>
        <el-dialog v-model="dialogVisible" title="提示" width="500">
          <span>您还未登录，是否前往登录？</span>
          <template #footer>
            <div class="dialog-footer">
              <el-button @click="dialogVisible = false">取消</el-button>
              <el-button type="primary" @click="handleConfirm">
                确认
              </el-button>
            </div>
          </template>
        </el-dialog>
      </div>
    </div>
    <div class="container" v-else>
      <el-empty description="购物车是空的">
        <template #default>
          <el-button type="primary" @click="$router.push('/')"
            >去逛逛
          </el-button>
        </template>
      </el-empty>
    </div>
  </div>
</template>

<style scoped lang="scss">
.el-breadcrumb {
  padding: 25px 10px;
}

:deep(.el-table) {
  background-color: #fff;
  color: #666;
  --el-table-row-hover-bg-color: transparent;

  .el-table__cell {
    font-weight: normal;
    color: #666;
    line-height: 50px;
    font-size: 16px;
    text-align: center;
  }

  .el-table__row {
    padding: 10px 0;

    .info {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      gap: 10px;
      img {
        width: 100px;
        height: 100px;
      }
    }

    .totalPrice {
      color: $priceColor;
    }
  }
}

.total-box {
  margin: 15px 0;
  padding: 15px 20px;
  background-color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 16px;
  letter-spacing: 1px;

  em {
    color: $priceColor;
    font-style: normal;
    font-weight: 500;
    font-size: 18px;
  }
}
</style>
