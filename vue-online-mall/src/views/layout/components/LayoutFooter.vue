<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { ShoppingCart, Wallet, Star } from '@element-plus/icons-vue'

const route = useRoute()
const isCategory = ref(route.path.startsWith('/category'))
</script>

<template>
  <div class="layout-footer">
    <div class="service">
      <div class="container">
        <ul>
          <li>
            <h4>客户服务</h4>
            <div style="display: inline-block">
              <i class="iconfont icon-zaixiankefu"></i>
              <p>在线客服</p>
            </div>
            <div style="display: inline-block">
              <i class="iconfont icon-wentifankui"></i>
              <p>问题反馈</p>
            </div>
          </li>
          <li>
            <h4>关注我们</h4>
            <div style="display: inline-block">
              <i class="iconfont icon-weixin"></i>
              <p>公众号</p>
            </div>
            <div style="display: inline-block">
              <i class="iconfont icon-weibo"></i>
              <p>微博</p>
            </div>
          </li>
          <li
            style="
              display: flex;
              flex-wrap: wrap;
              /* align-items: center; */
              text-align: center;
              justify-content: center;
              gap: 0;
            "
          >
            <h4 style="width: 100%">下载APP</h4>
            <div
              style="
                display: inline-block;
                text-align: center;
                padding: 5px;
                margin-top: -3px;
              "
            >
              <img src="@/assets/images/qrcode.jpg" style="display: block" />
            </div>
            <div style="display: inline-block; border: none; margin-top: -3px">
              <p>扫描二维码<br />立马下载APP</p>
              <el-button type="primary">下载页面</el-button>
            </div>
          </li>
          <li style="border-right: none">
            <h4>服务热线</h4>
            <div
              style="display: block; border: none; font-size: #666; width: 100%"
            >
              <p style="font-size: 18px; color: #555; margin-top: 20px">
                400-888-8888
              </p>
              <p>周一至周日 8:00-18:00</p>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <div class="promise">
      <div class="container">
        <ul class="promise-list">
          <li>
            <el-icon><ShoppingCart /></el-icon>价格亲民
          </li>
          <li>
            <el-icon><Wallet /></el-icon>物流快捷
          </li>
          <li>
            <el-icon><Star /></el-icon>品质新鲜
          </li>
        </ul>
      </div>
    </div>

    <div class="copyright">
      <div class="container">
        <p>
          <a href="javascript:;">关于我们</a>
          <a href="javascript:;">帮助中心</a>
          <a href="javascript:;">售后服务</a>
          <a href="javascript:;">配送与验收</a>
          <a href="javascript:;">商务合作</a>
          <a href="javascript:;">搜索推荐</a>
          <a href="javascript:;">友情链接</a>
        </p>
        <p>Copyright © 2026 Chenxz. All rights reserved.</p>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.service {
  background-color: #fff;
  .container {
    padding: 60px 0 40px 25px;
  }
  ul {
    display: flex;
    li {
      border-right: 1px solid #eee;
      height: 190px;
      text-align: center;
      padding: 0 40px;
      h4 {
        font-size: 18px;
        color: #999;
        font-weight: normal;
      }
      div {
        margin: 36px 12px 0 0;
        width: 95px;
        height: 95px;
        padding-top: 10px;
        border: 1px solid #ededed;
        color: #999;
        i {
          display: block;
          font-size: 36px;
          color: #666;
          &:hover {
            color: $xtxColor;
          }
        }
      }
    }
  }
}

.promise {
  background-color: #333;

  .promise-list {
    display: flex;
    height: 140px;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #434343;
    padding: 0px 150px;

    li {
      height: 58px;
      line-height: 58px;
      color: #fff;
      font-size: 28px;

      .el-icon {
        box-sizing: content-box; //这很关键, 意味着padding不属于内容部分
        padding: 5px;
        vertical-align: middle;
        border-radius: 50%;
        border: 3px solid #fff;
        font-size: 36px;
        margin-right: 12px;
        transition: all 0.3s ease-in-out;

        &:hover {
          color: $xtxColor;
          border-color: $xtxColor;
          box-shadow: 0 0 20px rgba($xtxColor, 0.6);
        }

        &:hover svg {
          transform: scale(1.1);
        }

        svg {
          transition: all 0.3s ease-in-out;
        }
      }
    }
  }
}

.copyright {
  background-color: #333;
  height: 160px;
  padding-top: 50px;
  text-align: center;
  color: #999;
  font-size: 16px;

  p {
    line-height: 1;
    margin-bottom: 20px;

    a {
      line-height: 1;
      padding: 0 15px;
      color: #999;
      font-size: 15px;

      &:hover {
        color: $xtxColor;
      }

      ~ a {
        border-left: 1px solid #999;
      }
    }
  }
}
</style>
