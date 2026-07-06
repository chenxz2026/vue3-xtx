<script setup>
import { Female } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/modules/user'
import { useRouter } from 'vue-router'
import { watch } from 'vue'
const userStore = useUserStore()
const router = useRouter()

const confirm = () => {
  userStore.clearUserInfo()
  router.push('/login')
}
</script>

<template>
  <nav class="layout-nav">
    <div class="container">
      <ul v-if="!userStore.userInfo.token">
        <li><RouterLink to="/login">请先登录</RouterLink></li>
        <li><RouterLink to="/login">免费注册</RouterLink></li>
        <li><RouterLink to="/">帮助中心</RouterLink></li>
        <li><RouterLink to="/">关于我们</RouterLink></li>
        <li>
          <a href="#"><i class="iconfont icon-shouji"></i>手机版</a>
        </li>
      </ul>
      <ul v-else>
        <li>
          <RouterLink to="/">
            <el-icon
              style="vertical-align: middle; margin-right: 5px; font-size: 16px"
              ><Female />
            </el-icon>
            杨过</RouterLink
          >
        </li>
        <li>
          <a @click.prevent>
            <el-popconfirm
              class="box-item"
              title="确定要退出登录吗？"
              placement="top-start"
              confirm-button-text="确认"
              cancel-button-text="取消"
              @confirm="confirm"
            >
              <template #reference> 退出登录 </template>
            </el-popconfirm>
          </a>
        </li>
        <li><RouterLink to="/member/order">我的订单</RouterLink></li>
        <li><RouterLink to="/member">会员中心</RouterLink></li>

        <li>
          <a href="#"><i class="iconfont icon-shouji"></i>手机版</a>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style lang="scss" scoped>
.layout-nav {
  background-color: #333;
  ul {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    height: 53px;
    li {
      a {
        display: inline-block;
        color: #cdcdcd;
        padding: 0 15px;
        line-height: 1;
        i {
          font-size: 14px;
          margin-right: 2px;
        }
        &:hover {
          color: $xtxColor;
        }
      }
      //兄弟选择器
      ~ li {
        a {
          border-left: 2px solid #666;
        }
      }
    }
  }
}
</style>
