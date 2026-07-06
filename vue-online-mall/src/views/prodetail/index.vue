<script setup>
import XtxSku from '@/components/XtxSku/index.vue'
import { Ticket, Opportunity, StarFilled, Menu } from '@element-plus/icons-vue'
import GoodItem from '@/components/GoodItemNew.vue'
import { watch, ref } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue' // 1. 引入 Swiper 核心组件
import { Navigation, Pagination } from 'swiper/modules' // 2. 引入需要用到的模块：Navigation(左右箭头), Pagination(底部小圆点)
// 3. 引入 Swiper 官方基础样式
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { getGoodsDetail } from '@/apis/detail'
import { useRoute } from 'vue-router'
import DetailHot from './components/DetailHot.vue'
import GoodsImage from './components/GoodsImage.vue'
import { regionData, codeToText } from 'element-china-area-data'
import { useCartStore } from '@/stores/modules/cart.js'
import { ElMessage } from 'element-plus'

const activeName = ref('detail')

const goodsList = ref({})
const route = useRoute()
const cartStore = useCartStore()

// 绑定模块
const modules = [Navigation, Pagination]
// 模拟假数据（实际开发中换成你的接口数据，如 goodsList）
const mockGoods = ref([])

// 获取商品详情
const fetchGoodsDetail = async (id = route.params.id) => {
  const res = await getGoodsDetail(id)
  goodsList.value = res.data.result

  //给轮播图赋值
  mockGoods.value = [
    ...goodsList?.value.similarProducts,
    ...goodsList?.value.similarProducts,
    ...goodsList?.value.similarProducts
  ]
}

fetchGoodsDetail()

//选择地址
const selectedOptions = ref({ 0: '11', 1: '1101', 2: '110101' })
const handleAddChange = (value) => {
  // value 是一个数组，里面存的是区域的 Code 码，例如：['110000', '110100', '110101']
  console.log('选中的Code码:', value)
  if (value && value.length > 0) {
    const province = codeToText[value[0]]
    const city = codeToText[value[1]]
    const area = codeToText[value[2]]
    console.log(`最终地址: ${province} ${city} ${area}`)
    console.log(selectedOptions.value)
  }
}

//sku选择
let skuObj = {}
const skuChange = (sku) => {
  skuObj = sku
}

//数量
const num = ref(1)
const numChange = (value) => {
  num.value = value
}

//加入购物车
const addCart = () => {
  if (skuObj.skuId) {
    cartStore.addCart({
      id: goodsList.value.id,
      name: goodsList.value.name,
      pictures: goodsList.value.mainPictures[0],
      price: goodsList.value.price,
      count: num.value,
      skuId: skuObj.skuId,
      attrsText: skuObj.specsText,
      selected: true
    })
  } else {
    ElMessage.warning('请选择商品规格')
  }
}

watch(
  () => route.params.id,
  () => {
    fetchGoodsDetail(route.params.id)
  },
  {
    immediate: true
  }
)
</script>

<template>
  <div class="product-detail">
    <div class="container">
      <!-- 面包屑 -->
      <el-breadcrumb separator=">" class="bread">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item
          :to="{ path: `/category/${goodsList.categories?.[1].id}` }"
        >
          {{ goodsList.categories?.[1].name }}
        </el-breadcrumb-item>
        <el-breadcrumb-item
          :to="{ path: `/category/sub/${goodsList.categories?.[0].id}` }"
        >
          {{ goodsList.categories?.[0].name }}
        </el-breadcrumb-item>
        <el-breadcrumb-item>promotion detail</el-breadcrumb-item>
      </el-breadcrumb>

      <!-- 主要内容 -->
      <div class="info">
        <div class="goods-info">
          <div class="media">
            <div class="goods-image">
              <GoodsImage :imageList="goodsList.mainPictures" />
            </div>
            <ul class="goods-sales">
              <li>
                <p>销量人气</p>
                <p>{{ goodsList.salesCount }}+</p>
                <p>
                  <el-icon><Opportunity /></el-icon>销量人气
                </p>
              </li>
              <li>
                <p>商品评价</p>
                <p>{{ goodsList.commentCount }}+</p>
                <p>
                  <el-icon><Ticket /></el-icon>查看评价
                </p>
              </li>
              <li>
                <p>收藏人气</p>
                <p>{{ goodsList.collectCount }}+</p>
                <p>
                  <el-icon><StarFilled /></el-icon>收藏商品
                </p>
              </li>
              <li>
                <p>品牌信息</p>
                <p>{{ goodsList.brand?.name }}</p>
                <p>
                  <el-icon><Menu /></el-icon>品牌主页
                </p>
              </li>
            </ul>
          </div>
          <div class="spec">
            <p class="g-name">{{ goodsList.name }}</p>
            <p class="g-desc">{{ goodsList.desc }}</p>
            <p class="g-price">
              <span>{{ goodsList.price }}</span>
              <span>{{ goodsList.oldPrice }}</span>
            </p>
            <div class="g-service">
              <dl>
                <dt>促销</dt>
                <dd>满100减20</dd>
              </dl>
              <dl>
                <dt>配送</dt>
                <dd>
                  至&nbsp;<el-cascader
                    v-model="selectedOptions"
                    :options="regionData"
                    @change="handleAddChange"
                    clearable
                    placeholder="湖北省 / 黄冈市 / 武穴市"
                  />
                </dd>
              </dl>
              <dl>
                <dt>售后</dt>
                <dd>无忧退货</dd>
                <dd>快速退款</dd>
                <dd>免费包邮</dd>
              </dl>
            </div>
            <!-- sku组件 -->
            <XtxSku :goods="goodsList" @change="skuChange" />
            <!-- 数量组件 -->
            <div class="num">
              <p>数量</p>
              <el-input-number
                v-model="num"
                :min="1"
                :max="10"
                @change="numChange"
              />
            </div>
            <!-- 加入购物车 -->
            <el-button
              type="primary"
              size="large"
              style="
                width: 120px;
                height: 40px;
                font-size: 16px;
                margin-top: 20px;
              "
              @click="addCart"
            >
              加入购物车
            </el-button>
          </div>
        </div>
      </div>

      <!-- 轮播图 -->
      <div class="goods-recommend">
        <h3 class="title">
          <i class="iconfont icon-arrow-right"></i> 同类商品推荐
        </h3>
        <swiper
          :modules="modules"
          :slides-per-view="4"
          :slides-per-group="4"
          :navigation="true"
          :pagination="{ clickable: true }"
          class="recommend-swiper"
        >
          <swiper-slide
            v-for="item in mockGoods"
            :key="item.id"
            v-if="mockGoods.length > 0"
          >
            <GoodItem :item="item" />
          </swiper-slide>
        </swiper>
      </div>

      <!-- 底部 -->
      <div class="goods-footer">
        <div class="goods-airticle">
          <div class="goods-tabs">
            <el-tabs class="tabs" v-model="activeName">
              <el-tab-pane label="商品详情" name="detail">
                <div class="detail">
                  <div class="attri">
                    <dl v-for="i in goodsList.details?.properties" :key="i">
                      <dt>{{ i.name }}</dt>
                      <dd>{{ i.value }}</dd>
                    </dl>
                  </div>
                  <img
                    v-img-lazy="imgUrl"
                    v-for="imgUrl in goodsList.details?.pictures"
                    :key="imgUrl"
                  />
                </div>
              </el-tab-pane>
              <el-tab-pane label="商品评价" name="comment"></el-tab-pane>
            </el-tabs>
          </div>
          <!-- warning -->
          <div class="goods-warning" data-v-2d293123="" data-v-720f8111="">
            <h3 data-v-2d293123="">注意事项</h3>
            <p class="tit" data-v-2d293123="">• 购买运费如何收取？</p>
            <p data-v-2d293123="">
              单笔订单金额(不含运费)满88元免邮费；不满88元，每单收取10元运费。（港澳台地区需满500元免邮费；不满500元，每单收取30元运费)
            </p>
            <br data-v-2d293123="" />
            <p class="tit" data-v-2d293123="">• 使用什么快递发货?</p>
            <p data-v-2d293123="">
              默认使用顺丰快递发货(个别商品使用其他快递）
            </p>
            <p data-v-2d293123="">
              配送范围覆盖全国大部分地区(港澳台地区除外）
            </p>
            <br data-v-2d293123="" />
            <p class="tit" data-v-2d293123="">• 如何申请退货?</p>
            <p data-v-2d293123="">
              1.自收到商品之日起30日内，顾客可申请无忧退货，退款将原路返还，不同的银行处理时间不同，预计1-5个工作日到账；
            </p>
            <p data-v-2d293123="">
              2.内裤和食品等特殊商品无质量问题不支持退货；
            </p>
            <p data-v-2d293123="">
              3.退货流程：
              确认收货-申请退货-客服审核通过-用户寄回商品-仓库签收验货-退款审核-退款完成；
            </p>
            <p data-v-2d293123="">
              4.因小兔鲜儿产生的退货，如质量问题，退货邮费由小兔鲜儿承担，退款完成后会以现金券的形式报销。因客户个人原因产生的退货，购买和寄回运费由客户个人承担。
            </p>
          </div>
        </div>
        <div class="goods-aside">
          <DetailHot title="24小时热榜" :list="goodsList.hotByDay" />
          <DetailHot title="24小时热榜" :list="goodsList?.similarProducts" />
        </div>
      </div>

      <el-backtop :right="50" :bottom="50" :visibility-height="2000" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
// 轮播图
.goods-recommend {
  background-color: #fff;
  padding: 30px;
  margin-top: 15px;

  .title {
    font-size: 20px;
    font-weight: normal;
    margin-bottom: 30px;
    padding-left: 10px;
    i {
      color: $xtxColor; /* 小兔鲜主题绿 */
      margin-right: 5px;
    }
  }
}
.recommend-swiper {
  padding: 0 50px 50px;
  /* 给左右箭头和底部小圆点留出足够空间 */
  // 1. 修改左右箭头样式
  :deep(.swiper-button-next),
  :deep(.swiper-button-prev) {
    color: #ddd; /* 默认灰白色 */
    transition: all 0.3s;
    &::after {
      font-size: 10px; /* 调小箭头尺寸 */
    }
    &:hover {
      color: $xtxColor; /* 悬浮时变绿 */
    }
    svg {
      width: 18px;
    }
  }

  :deep(.swiper-wrapper) {
    margin: 30px;
    box-sizing: border-box;
  }

  :deep(.swiper-button-prev) {
    left: 20px;
    top: 100px;
  }
  :deep(.swiper-button-next) {
    right: 20px;
    top: 100px;
  }
  // 2. 修改底部指示点样式
  :deep(.swiper-pagination-bullet) {
    background: #ccc;
    opacity: 0.6;
    width: 10px;
    height: 10px;
    &:hover {
      background: $xtxColor; /* 激活时变成小兔鲜绿 */
      opacity: 1;
    }
  }
  :deep(.swiper-wrapper) {
    margin: 0px 30px;
  }

  :deep(.swiper-pagination-bullet.swiper-pagination-bullet-active) {
    background-color: $xtxColor !important;
    opacity: 0.8;
  }
}
//面包屑
.bread {
  margin-top: 20px;
  padding-left: 15px;
}
//goods-info
.goods-info {
  display: flex;
  background-color: #fff;
  min-height: 600px;
  margin-top: 20px;
  // 左部图片
  .media {
    width: 580px;
    height: 600px;
    padding: 30px 50px;
    .goods-image {
      display: flex;
      position: relative;
      width: 480px;
      height: 400px;
    }

    .goods-sales {
      display: flex;
      width: 400px;
      align-items: center;
      text-align: center;
      height: 140px;

      li {
        flex: 1;
        position: relative;

        & ~ li::before {
          content: '';
          position: absolute;
          top: 10px;
          left: 0;
          height: 60px;
          border-left: 1px solid #e4e4e4;
        }

        p {
          &:first-child {
            color: #999;
          }

          &:nth-child(2) {
            margin-top: 10px;
            color: $priceColor;
          }

          &:last-child {
            margin-top: 10px;
            color: #666;

            .el-icon {
              color: $xtxColor;
              vertical-align: middle;
              font-size: 16px;
              margin-right: 2px;
            }

            &:hover {
              color: $xtxColor;
              cursor: pointer;
            }
          }
        }
      }
    }
  }

  //右边详情
  .spec {
    flex: 1;
    padding: 30px 30px 30px 0;

    .g-name {
      font-size: 22px;
    }

    .g-desc {
      margin-top: 10px;
      color: #999;
    }

    .g-price {
      margin-top: 10px;
      span {
        color: $priceColor;
        font-size: 22px;
        margin-right: 10px;
        &::before {
          content: '¥';
          font-size: 14px;
        }

        &:last-child {
          color: #999;
          text-decoration: line-through;
          font-size: 16px;
        }
      }
    }

    .g-service {
      margin-top: 10px;
      background-color: #f5f5f5;
      width: 500px;
      padding: 20px 10px 0px 10px;

      dl {
        display: flex;
        align-items: center;
        padding-bottom: 20px;

        dt {
          width: 50px;
          color: #999;
        }

        dd {
          color: #666;
          :deep(.el-cascader) {
            margin-left: 3px;
            .el-input__inner {
              font-size: 12px;
              color: #666;
            }
          }
        }

        &:last-child {
          dd {
            margin-right: 10px;
            &::before {
              content: '•';
              margin-right: 2px;
              color: $xtxColor;
              line-height: 14px;
            }
          }
        }
      }
    }

    .num {
      display: flex;
      align-items: center;

      p {
        color: #999;
        width: 60px;
        padding-left: 10px;
      }

      :deep(.el-input-number) {
        .el-input__inner {
          width: 50px;
          color: #666;
        }
      }
    }
  }
}

.goods-footer {
  display: flex;
  margin-top: 20px;
}

.goods-airticle {
  margin-right: 20px;
  width: 940px;

  .goods-tabs {
    min-height: 600px;
    background-color: #fff;
    // 切换栏头部
    :deep(.tabs) {
      .el-tabs__nav-wrap {
        &::after {
          display: none;
        }
      }
      .el-tabs__nav-scroll {
        border-bottom: 1px solid #e4e4e4;
      }

      .el-tabs__item {
        height: 70px;
        line-height: 70px;
        padding: 0 40px;
        font-size: 18px;
        color: #333;
        border-right: 1px solid #f5f5f5;

        &:last-child {
          border-right: none;
          &::after {
            content: '(0)';
            color: $priceColor;
            margin-left: 3px;
          }
        }
      }
    }

    .detail {
      padding: 40px;

      .attri {
        display: flex;
        flex-wrap: wrap;
        margin-bottom: 40px;

        dl {
          display: flex;
          margin-bottom: 10px;
          width: 50%;

          dt {
            width: 100px;
            color: #999;
          }

          dd {
            flex: 1;
            color: #666;
          }
        }
      }

      > img {
        width: 100%;
      }
    }
  }

  .goods-warning {
    margin-top: 20px;
    background-color: #fff;
    padding-bottom: 40px;
    margin-bottom: 20px;

    h3 {
      height: 70px;
      line-height: 70px;
      font-size: 18px;
      border-bottom: 1px solid #f5f5f5;
      padding-left: 50px;
      font-weight: 400;
      margin-bottom: 10px;
    }

    p {
      line-height: 40px;
      padding: 0 25px;
      color: #666;

      &.tit {
        color: #333;
      }
    }
  }
}

.goods-aside {
  width: 280px;
  min-height: 1000px;
}
</style>
