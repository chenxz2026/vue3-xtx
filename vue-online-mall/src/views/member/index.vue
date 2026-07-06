<script setup>
const handleOpen = (key, keyPath) => {
  // console.log(key, keyPath)
}
const handleClose = (key, keyPath) => {
  // console.log(key, keyPath)
}
</script>

<template>
  <div class="container">
    <div class="member">
      <el-container>
        <!-- 左侧 -->
        <el-aside width="200px">
          <el-menu
            :router="true"
            :default-active="$route.path"
            class="el-menu-vertical-demo"
            @open="handleOpen"
            @close="handleClose"
          >
            <el-menu-item-group title="我的账户">
              <el-menu-item index="/member/user">个人中心</el-menu-item>
            </el-menu-item-group>
            <el-menu-item-group title="交易管理">
              <el-menu-item index="/member/order">我的订单</el-menu-item>
            </el-menu-item-group>
          </el-menu>
        </el-aside>

        <!-- 右边 -->
        <el-container class="member-right">
          <RouterView />
        </el-container>
      </el-container>
    </div>
  </div>
</template>

<style scoped lang="scss">
.member {
  margin: 20px 0;

  .el-aside {
    background-color: #fff;
  }
  .member-right {
    background-color: #fff;
    margin-left: 20px;
  }
}

:deep(.el-menu) {
  height: 100%;
  padding: 15px;
  .el-menu-item-group__title {
    font-size: 16px;
    color: #333;
  }

  .el-menu-item {
    font-size: 14px;
    color: #999;
    position: relative;
    margin-bottom: 25px;

    &.is-active {
      color: $xtxColor;
    }

    &.is-active::before {
      position: absolute;
      top: 30%;
      left: 5%;
      content: '.';
      font-size: 30px;
      line-height: 0;
      margin-right: 5px;
    }
  }
}
</style>
