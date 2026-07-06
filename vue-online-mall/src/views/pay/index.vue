<script setup>
import { useCountDown } from '@/composables/useCountDown'
import { useRoute } from 'vue-router'
import { getPayDetailApi } from '@/apis/pay'
import { Shop, ChromeFilled, CircleCheck } from '@element-plus/icons-vue'
import { ref } from 'vue'

const route = useRoute()

//倒计时
const { formTime, start } = useCountDown()

const timer = ref(Date.now() + 1800000)

//支付平台
const payPlatforms = ref('')

//支付方式
const payMethods = ref('')

//支付详情
const payInfo = ref({})
const getPayInfo = async () => {
  const res = await getPayDetailApi(route.query.id)
  payInfo.value = res.data.result
  start(payInfo.value.countdown) // 30分钟后过期
}
getPayInfo()

//支付带参数
const baseURL = 'http://pcapi-xiaotuxian-front-devtest.itheima.net/'
const backURL = 'http://127.0.0.1:5173/paycallback'
const redirectUrl = encodeURIComponent(backURL)
const payUrl = `${baseURL}pay/aliPay?orderId=${route.query.id}&redirect=${redirectUrl}`

const goPay = () => {
  window.location.href = payUrl
}
</script>

<template>
  <div class="container">
    <div class="pay">
      <!-- 面包屑 -->
      <el-breadcrumb separator=">">
        <el-breadcrumb-item to="/">首页</el-breadcrumb-item>
        <el-breadcrumb-item to="/cartlist">购物车</el-breadcrumb-item>
        <el-breadcrumb-item>填写订单</el-breadcrumb-item>
      </el-breadcrumb>

      <!-- 主体头部 -->
      <div class="pay-title">
        <div class="left">
          <el-icon><CircleCheck /></el-icon>
          <div class="timer">
            <h4>订单提交成功! 请尽快完成支付.</h4>
            <p>
              支付还剩<span
                ><el-countdown :value="timer" format="mm分ss秒" /></span
              >, 超时将取消订单{{ formTime }}
            </p>
          </div>
        </div>
        <div class="total">
          应付金额: <span>&yen;{{ payInfo.payMoney?.toFixed(2) }}</span>
        </div>
      </div>

      <!-- 支付方式 -->
      <div class="pay-type">
        <div class="head">请选择以下支付方式</div>
        <p class="title">支付平台</p>
        <el-radio-group v-model="payPlatforms" size="large">
          <el-radio-button value="alipay" @click="goPay">
            <template #default>
              <el-icon><ChromeFilled /></el-icon>
              支付宝
            </template>
          </el-radio-button>
          <el-radio-button value="wechat">
            <template #default>
              <el-icon><Shop /></el-icon>
              微信支付
            </template>
          </el-radio-button>
        </el-radio-group>
        <p class="title">支付方式</p>
        <el-radio-group v-model="payMethods" size="large">
          <el-radio-button label="招商银行" value="zhao" />
          <el-radio-button label="工商银行" value="gong" />
          <el-radio-button label="建设银行" value="jian" />
          <el-radio-button label="农业银行" value="nong" />
          <el-radio-button label="交通银行" value="jiao" />
        </el-radio-group>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.el-breadcrumb {
  padding: 25px 10px;
}

.pay-title {
  height: 240px;
  width: 100%;
  background-color: #fff;
  display: flex;
  align-items: center;
  padding: 0 80px;

  .left {
    flex: 1;
    display: flex;
    align-items: center;

    :deep(.el-icon) {
      font-size: 80px;
      background-color: #1dc779;
      overflow: hidden;
      border-radius: 50%;
      margin-right: 25px;

      path {
        &:first-child {
          fill: #1dc779;
        }
        &:last-child {
          fill: #fff;
        }
      }
    }

    .timer {
      h4 {
        font-size: 20px;
        margin-bottom: 5px;
        font-weight: normal;
      }

      p {
        color: #999;
        font-size: 16px;

        :deep(.el-statistic) {
          display: inline-block;

          .el-statistic__number {
            font-size: 16px;
            color: #999;
          }
        }
      }
    }
  }

  .total {
    color: #999;
    font-size: 16px;
    span {
      color: $priceColor;
      font-size: 20px;
    }
  }
}

.pay-type {
  margin-top: 20px;
  background-color: #fff;
  padding-bottom: 70px;
  margin-bottom: 20px;

  .head {
    line-height: 70px;
    height: 70px;
    padding-left: 30px;
    font-size: 16px;
    border-bottom: 1px solid #f5f5f5;
  }

  .title {
    line-height: 70px;
    height: 70px;
    padding-left: 30px;
    font-size: 16px;
  }

  :deep(.el-radio-group) {
    display: flex;
    gap: 25px;
    margin-left: 25px;
  }

  :deep(.el-icon) {
    vertical-align: middle;
    font-size: 24px;
  }
}
</style>
