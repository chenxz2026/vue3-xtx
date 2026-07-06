<script setup>
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import { Timer } from '@element-plus/icons-vue'
import dayjs from 'dayjs'
import SkuPreview from '@/components/SkuPreview.vue'
import { getOrderList } from '@/apis/order'
import { ref } from 'vue'

const tabTypes = [
  { name: 'all', label: '全部订单' },
  { name: 'unpay', label: '待付款' },
  { name: 'deliver', label: '待发货' },
  { name: 'receive', label: '待收货' },
  { name: 'comment', label: '待评价' },
  { name: 'complete', label: '已完成' },
  { name: 'cancel', label: '已取消' }
]

const activeName = ref('all')

//tab切换
const stateMap = {
  all: 0,
  unpay: 1,
  deliver: 2,
  receive: 3,
  comment: 4,
  complete: 5,
  cancel: 6
}
const handleChange = (name) => {
  params.value.orderState = stateMap[name]
  params.value.page = 1
  getList()
}

//订单列表
const orderList = ref([])
const params = ref({
  orderState: 0,
  page: 1,
  pageSize: 2
})
const getList = async () => {
  const res = await getOrderList(params.value)
  orderList.value = res.data.result
  // console.log(orderList.value)
}
getList()

//分页
const handleSizeChange = (newSize) => {
  params.value.pageSize = newSize
  params.value.page = 1
  getList()
}
const handleCurrentChange = (newPage) => {
  params.value.page = newPage
  getList()
}
</script>

<template>
  <div class="member-order">
    <el-tabs v-model="activeName" class="demo-tabs" @tab-change="handleChange">
      <el-tab-pane
        :label="tab.label"
        :name="tab.name"
        v-for="tab in tabTypes"
        :key="tab.name"
      >
        <div class="main">
          <ul class="orderlist">
            <li v-for="item in orderList.items" :key="item.id">
              <div class="header">
                <span
                  >下单时间:
                  {{
                    dayjs(item.payLatestTime).format('YYYY-MM-DD HH:mm:ss')
                  }}</span
                >
                <span>订单编号: {{ item.id }}</span>
                <span v-if="item.orderState === 1" style="float: right">
                  <el-icon><Timer /></el-icon>
                  付款截止时间:
                  {{ dayjs(item.coutdown).format('HH时mm分ss秒') }}</span
                >
              </div>
              <div class="body">
                <div class="skus">
                  <SkuPreview
                    :sku="sku"
                    v-for="sku in item.skus"
                    :key="sku.id"
                  />
                </div>
                <div class="state">
                  <p v-if="item.orderState === 1">待付款</p>
                  <p v-if="item.orderState === 2">待发货</p>
                  <p v-if="item.orderState === 3">
                    <a href="javascript:;" class="green">查看物流</a>
                  </p>
                  <p v-if="item.orderState === 4">
                    <a href="javascript:;" class="green">评价商品</a>
                  </p>
                  <p v-if="item.orderState === 5">
                    <a href="javascript:;" class="green">查看评价</a>
                  </p>
                </div>
                <div class="amount">
                  <div class="g-pay">应付金额: ¥{{ item.totalMoney }}</div>
                  <div class="d-pay">
                    运费: ¥{{ item.payMoney - item.totalMoney }}
                  </div>
                  <div class="t-pay red">总金额: ¥{{ item.payMoney }}</div>
                </div>
                <div class="btn">
                  <el-button type="primary" size="small">立即付款</el-button>
                  <el-button size="small">查看详情</el-button>
                </div>
              </div>
            </li>
          </ul>
        </div>
        <el-config-provider :locale="zhCn">
          <el-pagination
            v-model:current-page="params.page"
            v-model:page-size="params.pageSize"
            :page-sizes="[2, 3, 5, 10]"
            layout="total, sizes, prev, pager, next, jumper"
            :total="orderList.counts"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          />
        </el-config-provider>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<style scoped lang="scss">
:deep(.el-pagination) {
  display: flex;
  justify-content: center;
  margin: 15px 0px 5px;

  .number {
    background-color: #f0f2f5;
    margin-right: 6px;

    &.is-active {
      background-color: $xtxColor;
      color: #fff;
    }
  }

  .btn-prev {
    background-color: #f0f2f5;
    margin-right: 6px;
    &:hover {
      background-color: $xtxColor;
      color: #fff;
    }
  }
  .btn-next {
    background-color: #f0f2f5;
    &:hover {
      background-color: $xtxColor;
      color: #fff;
    }
  }
}

.member-order {
  width: 100%;
  padding: 15px;
}

.main {
  .orderlist {
    li {
      margin-bottom: 20px;
      .header {
        height: 50px;
        line-height: 50px;
        background-color: #f5f5f5;
        padding: 0 20px;
        overflow: hidden;

        span {
          margin-right: 20px;
        }
      }

      .body {
        display: flex;
        align-items: stretch;

        .skus {
          width: 520px;
          padding: 10px;
          border-bottom: 1px solid #f5f5f5;

          .sku-preview {
            &:last-child {
              border: none;
              padding-bottom: 0;
            }
          }
        }

        .state {
          text-align: center;
          padding: 15px;
          width: 120px;
          border: 1px solid #f5f5f5;
          .green {
            color: $xtxColor;
          }
        }

        .amount {
          text-align: center;
          padding: 15px;
          width: 180px;
          color: #666;
          border: 1px solid #f5f5f5;

          & > div {
            margin-bottom: 5px;
          }

          .red {
            color: $priceColor;
          }
        }

        .btn {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 10px;

          .el-button {
            margin-left: 0px;
          }
        }
      }
    }
  }
}
</style>
