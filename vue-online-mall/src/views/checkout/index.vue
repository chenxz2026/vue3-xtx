<script setup>
import { useRouter } from 'vue-router'
import { postOrderApi, getCheckInfoApi } from '@/apis/checkout'
import { ref } from 'vue'
import { useCartStore } from '@/stores'

const router = useRouter()
const deliveryType = ref(1)
const paymentMethod = ref(1)
const cartStore = useCartStore()

const checkInfo = ref({})
const getCheckInfo = async () => {
  const res = await getCheckInfoApi()
  checkInfo.value = res.data.result
  if (!checkInfo.value.goods || checkInfo.value.goods.length === 0) {
    ElMessage.warning('没有可结算商品')
    router.replace('/cartlist')
    return
  }

  if (
    checkInfo.value.userAddresses &&
    checkInfo.value.userAddresses.length > 0
  ) {
    const item = checkInfo.value.userAddresses.find(
      (item) => item.isDefault === 1
    )
    if (item) {
      curAddress.value = item
    }
  }
}
getCheckInfo()

//地址相关
const curAddress = ref({})
const activeAddress = ref({})

const dialogVisible = ref(false)

const showDialog = () => {
  dialogVisible.value = true
  // 原本的地址高亮
  activeAddress.value = { ...curAddress.value }
}

const handleConfirm = () => {
  if (activeAddress.value.id) {
    // 省得被覆盖
    curAddress.value = { ...activeAddress.value }
  }
  dialogVisible.value = false
  activeAddress.value = {}
}

//提交订单
const handleSubmit = async () => {
  const res = await postOrderApi({
    deliveryTimeType: 1,
    payType: 1,
    payChannel: 1,
    buyerMessage: '',
    goods: checkInfo.value.goods?.map((item) => ({
      skuId: item.skuId,
      count: item.count
    })),
    addressId: curAddress.value.id
  })
  const orderId = res.data.result.id
  // 跳转到订单详情页
  router.replace(`/pay?id=${orderId}`)
  // cartStore.clearCart()
  cartStore.reCartList() //接口会自动清除商品
}
</script>

<template>
  <div class="container" v-if="checkInfo.summary">
    <div class="checkout">
      <!-- 面包屑 -->
      <el-breadcrumb separator=">">
        <el-breadcrumb-item to="/">首页</el-breadcrumb-item>
        <el-breadcrumb-item to="/cartlist">购物车</el-breadcrumb-item>
        <el-breadcrumb-item>填写订单</el-breadcrumb-item>
      </el-breadcrumb>

      <div class="main">
        <div class="title">收货地址</div>
        <div class="address-all">
          <div class="text">
            <p v-if="!curAddress.id">您需要先添加收货地址才可提交订单。</p>
            <div v-else class="address-info">
              <div class="name">
                <span>收货人</span>:<span>{{ curAddress.receiver }}</span>
              </div>
              <div class="contact">
                <span>联系方式</span>:<span>{{ curAddress.contact }}</span>
              </div>
              <div class="address">
                <span>收货地址</span>:<span>{{ curAddress.address }}</span>
              </div>
            </div>
          </div>
          <div class="action">
            <el-button size="large" @click="showDialog">切换地址</el-button>
            <el-button size="large">添加地址</el-button>
          </div>
        </div>
        <div class="title-goods">商品信息</div>

        <!-- main table -->
        <el-table :data="checkInfo.goods">
          <el-table-column label="商品信息" width="400">
            <template #default="scope">
              <div
                class="info"
                @click="$router.push(`/detail/${scope.row.id}`)"
              >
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
              {{ scope.row.count }}
            </template>
          </el-table-column>
          <el-table-column label="小计" width="180">
            <template #default="scope">
              <p>&yen;{{ (scope.row.price * scope.row.count).toFixed(2) }}</p>
            </template>
          </el-table-column>
          <el-table-column label="实付" width="180">
            <template #default="scope">
              <p class="totalPrice">
                &yen;{{ (scope.row.price * scope.row.count).toFixed(2) }}
              </p>
            </template>
          </el-table-column>
        </el-table>

        <div class="title-time">配送时间</div>
        <div class="delivery-time">
          <el-radio-group v-model="deliveryType">
            <el-radio-button :value="1" border size="large"
              >不限送货时间：周一至周日</el-radio-button
            >
            <el-radio-button :value="2" border size="large"
              >工作日送货：周一至周五</el-radio-button
            >
            <el-radio-button :value="3" border size="large"
              >双休日、假日送货：周六至周日</el-radio-button
            >
          </el-radio-group>
        </div>

        <div class="title-way">支付方式</div>
        <div class="payment-method">
          <el-radio-group v-model="paymentMethod">
            <el-radio-button :value="1" border size="large"
              >在线支付</el-radio-button
            >
            <el-radio-button :value="2" border size="large"
              >货到付款</el-radio-button
            >
            <el-radio-button :value="3" border size="large"
              >其他支付方式</el-radio-button
            >
          </el-radio-group>
        </div>

        <div class="title-pay">金额明细</div>
        <div class="total-pay">
          <dl>
            <dt>商品件数</dt>
            ：
            <dd>{{ checkInfo.summary.goodsCount }}件</dd>
          </dl>
          <dl>
            <dt>商品总价</dt>
            ：
            <dd>&yen;{{ checkInfo.summary.totalPrice }}</dd>
          </dl>
          <dl>
            <dt>运费</dt>
            ：
            <dd>&yen;{{ checkInfo.summary.postFee }}</dd>
          </dl>
          <dl>
            <dt>应付总额</dt>
            ：
            <dd class="price">&yen;{{ checkInfo.summary.totalPayPrice }}</dd>
          </dl>
        </div>

        <div class="submit">
          <el-button type="primary" size="large" @click="handleSubmit"
            >提交订单
          </el-button>
        </div>

        <el-dialog v-model="dialogVisible" title="切换收货地址" width="500">
          <template #default>
            <ul class="list">
              <li
                v-for="address in checkInfo?.userAddresses"
                :key="address.id"
                :class="{ active: address.id === activeAddress.id }"
                @click="activeAddress = { ...address }"
              >
                <div class="text">
                  <div class="address-info">
                    <div class="name">
                      <span>收货人</span>:<span>{{ address.receiver }}</span>
                    </div>
                    <div class="contact">
                      <span>联系方式</span>:<span>{{ address.contact }}</span>
                    </div>
                    <div class="address">
                      <span>收货地址</span>:<span>{{ address.address }}</span>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </template>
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
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-dialog) {
  .text {
    flex: 1;
    align-items: center;
    min-height: 90px;
    margin-bottom: 15px;
    border: 1px solid #eee;
    padding: 10px;

    .address-info {
      display: flex;
      flex-direction: column;
      justify-content: center;
      color: #999;
      letter-spacing: 1px;
      div {
        line-height: 32px;
        display: flex;
        height: 32px;
        span {
          &:first-child {
            width: 60px;
            text-align: justify;
            text-align-last: justify;
          }

          &:nth-child(2) {
            color: #333;
            margin-left: 15px;
          }
        }
      }
    }
  }

  li.active {
    .text {
      background-color: rgba(39, 186, 155, 0.1);
      border: 1px solid $xtxColor;
    }
  }
}

.el-breadcrumb {
  padding: 25px 10px;
}

.main {
  background-color: #fff;
  padding: 0 20px;
  margin-bottom: 25px;

  div[class*='title'] {
    font-size: 16px;
    font-weight: 400;
    padding: 15px;
    color: #333;
    line-height: 50px;
    border-bottom: 1px solid #f5f5f5;
  }

  .address-all {
    margin-top: 20px;
    border-bottom: 1px solid #f5f5f5;
    display: flex;
    align-items: center;

    .text {
      flex: 1;
      align-items: center;
      min-height: 90px;
      padding: 15px;

      p {
        line-height: 90px;
        color: #999;
        text-align: center;
        width: 100%;
      }

      .address-info {
        display: flex;
        flex-direction: column;
        justify-content: center;
        margin-left: 15px;
        color: #999;
        letter-spacing: 1px;
        div {
          line-height: 32px;
          display: flex;
          height: 32px;
          span {
            &:first-child {
              width: 60px;
              text-align: justify;
              text-align-last: justify;
            }

            &:nth-child(2) {
              color: #333;
              margin-left: 15px;
            }
          }
        }
      }
    }

    .action {
      width: 420px;
      text-align: center;

      .el-button {
        margin-left: 10px;
        width: 140px;
        height: 46px;
        line-height: 44px;
        font-size: 14px;
        :deep(span) {
          color: #666;
          font-weight: normal;
        }
      }
    }
  }

  :deep(.el-table) {
    margin-top: 25px;
    background-color: #fff;
    color: #666;
    --el-table-row-hover-bg-color: transparent;

    .el-table__header {
      thead {
        tr {
          .el-table__cell {
            background-color: #f5f5f5 !important;
            padding: 20px;
          }
        }
      }
    }

    .el-table__header-wrapper {
      background-color: #f5f5f5;
    }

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

  :deep(.el-radio-group) {
    padding: 25px;
    display: flex;
    gap: 25px;
  }

  .total-pay {
    padding: 20px 0;
    border-bottom: 1px solid #f5f5f5;

    dl {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      line-height: 50px;
      color: #333;

      dt {
        width: 70px;
        text-align: justify;
        text-align-last: justify;
      }
      dd {
        width: 240px;
        text-align: right;
        padding-right: 70px;

        &.price {
          font-size: 20px;
          color: #cf4444;
        }
      }
    }
  }

  .submit {
    display: block;
    text-align: right;
    padding: 60px;

    .el-button {
      width: 180px;
      height: 50px;
      font-size: 18px;
      font-weight: 400;
      letter-spacing: 1px;
    }
  }
}
</style>
