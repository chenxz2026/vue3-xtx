<script setup>
import { ref } from 'vue'
import GoodItem from '@/components/GoodItemNew.vue'
import { getLikeListAPI } from '@/apis/member'
import { Female, Setting, AddLocation } from '@element-plus/icons-vue'

const likeList = ref([])
const getLikeList = async () => {
  const res = await getLikeListAPI({ limit: 4 })
  likeList.value = res.data.result
}
getLikeList()
</script>
<template>
  <div class="member-info">
    <div class="head">
      <div class="avator">
        <img src="@/assets/luzao.webp" alt="" />
        <p>杨过</p>
      </div>
      <div class="items">
        <a href="javascript:;">
          <el-icon><Female /></el-icon>
          <p>会员中心</p>
        </a>
        <a href="javascript:;">
          <el-icon><Setting /></el-icon>
          <p>安全设置</p>
        </a>
        <a href="javascript:;">
          <el-icon><AddLocation /></el-icon>
          <p>地址管理</p>
        </a>
      </div>
    </div>
    <h4>猜你喜欢</h4>
    <ul class="list" v-if="likeList.length > 0">
      <li v-for="item in likeList" :key="item.id">
        <GoodItem :item="item" />
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
.member-info {
  width: 100%;
}

.head {
  height: 132px;
  background: url(@/assets/images/center-bg.png) no-repeat center / cover;
  display: flex;
  align-items: center;

  .avator {
    flex: 1;
    display: flex;
    align-items: center;
    img {
      width: 85px;
      height: 85px;
      border-radius: 50%;
      overflow: hidden;
      margin-left: 60px;
    }

    p {
      padding-left: 26px;
      font-size: 18px;
      font-weight: normal;
      color: white;
    }
  }

  .items {
    flex: 1;
    display: flex;
    justify-content: space-around;
    align-items: center;

    a {
      color: #fff;
      text-align: center;
      font-size: 16px;

      .el-icon {
        font-size: 32px;
      }

      p {
        line-height: 32px;
      }
    }
  }
}

h4 {
  font-size: 22px;
  font-weight: 400;
  margin: 30px 25px 20px;
}

.list {
  display: flex;
  justify-content: center;
  padding-bottom: 15px;
}
</style>
