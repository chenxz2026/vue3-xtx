<script setup>
import { useUserStore } from '@/stores'
import { useRouter } from 'vue-router'

import {
  SwitchFilled,
  Lock,
  User,
  Phone,
  ArrowRight
} from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { ref } from 'vue'

const userStore = useUserStore()
const router = useRouter()

const activeTab = ref('first')

const usePhone = ref(false)

// 登录相关
const formRef = ref(null)
const ruleForm = ref({
  account: '',
  password: '',
  phone: '',
  code: '',
  agree: false
})
const rules = {
  account: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    {
      min: 6,
      max: 14,
      message: '密码长度必须在6到14个字符之间',
      trigger: 'blur'
    }
  ],
  phone: [{ required: true, message: '请输入手机号', trigger: 'blur' }],
  code: [{ required: true, message: '请输入验证码', trigger: 'blur' }],
  agree: [
    {
      validator: (rule, value, callback) => {
        if (!value) {
          callback(new Error('请同意隐私条款和服务条款'))
        } else {
          callback()
        }
      },
      message: '请同意隐私条款和服务条款',
      trigger: 'change'
    }
  ]
}
const submitForm = () => {
  formRef.value.validate(async (valid) => {
    if (valid) {
      await userStore.getUserInfo({
        account: ruleForm.value.account,
        password: ruleForm.value.password
      })

      ElMessage.success('登录成功')
      router.replace('/')
    }
  })
}
</script>

<template>
  <div class="login-header">
    <div class="container">
      <h1 class="logo">登录</h1>
      <RouterLink to="/">
        <p>进入网站首页</p>
        <el-icon><ArrowRight /></el-icon><el-icon><ArrowRight /></el-icon>
      </RouterLink>
    </div>
  </div>

  <div class="login-section">
    <div class="account-box">
      <el-tabs v-model="activeTab" class="tabs">
        <el-tab-pane label="账户登录" name="first">
          <div class="toggle" @click="usePhone = !usePhone">
            <el-icon v-if="!usePhone"><Phone /></el-icon>
            <el-icon v-else><User /></el-icon>
            {{ usePhone ? '切换到账户登录' : '切换到短信登录' }}
          </div>
          <div class="form">
            <el-form ref="formRef" :model="ruleForm" :rules="rules">
              <!-- 通过账号登录 -->
              <div class="account" v-if="!usePhone">
                <el-form-item prop="account">
                  <el-input
                    v-model="ruleForm.account"
                    placeholder="请输入用户名"
                  >
                    <template #prepend>
                      <el-icon><User /></el-icon>
                    </template>
                  </el-input>
                </el-form-item>
                <el-form-item prop="password">
                  <el-input
                    v-model="ruleForm.password"
                    type="password"
                    placeholder="请输入密码"
                  >
                    <template #prepend>
                      <el-icon><Lock /> </el-icon> </template
                  ></el-input>
                </el-form-item>
              </div>
              <!-- 手机登录 -->
              <div class="phone" v-if="usePhone">
                <el-form-item prop="phone">
                  <el-input v-model="ruleForm.phone" placeholder="请输入手机号">
                    <template #prepend>
                      <el-icon><Phone /> </el-icon> </template
                  ></el-input>
                </el-form-item>
                <el-form-item prop="code" class="send-code">
                  <el-input v-model="ruleForm.code" placeholder="请输入验证码">
                    <template #prepend>
                      <el-icon><SwitchFilled /></el-icon></template
                  ></el-input>
                </el-form-item>
              </div>
              <el-form-item prop="agree">
                <el-checkbox
                  v-model="ruleForm.agree"
                  size="default"
                  class="checkbox"
                  style="margin-top: 15px"
                >
                  <template #default>
                    <span>
                      我已同意<el-tag type="info">隐私条款</el-tag>和<el-tag
                        type="info"
                        >服务条款</el-tag
                      ></span
                    >
                  </template>
                </el-checkbox>
              </el-form-item>
              <el-form-item>
                <el-button
                  type="primary"
                  size="large"
                  @click="submitForm"
                  style="width: 100%; margin-top: 15px"
                >
                  登录
                </el-button>
              </el-form-item>
            </el-form>
          </div>
          <div class="action">
            <div class="button">忘记密码</div>
            <div class="button">注册账号</div>
          </div>
        </el-tab-pane>
        <el-tab-pane label="扫码登录" name="second">二维码</el-tab-pane>
      </el-tabs>
    </div>
  </div>

  <div class="login-footer">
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
</template>

<style scoped lang="scss">
.send-code {
  position: relative;
  z-index: 1;

  &::after {
    z-index: 1;
    content: '发送验证码';
    text-align: center;
    height: 32px;
    line-height: 32px;
    color: #666;
    position: absolute;
    right: 1px;
    top: 1px;
    bottom: 0;
    width: 100px;
    background-color: #f5f5f5;
  }
}
.login-header {
  background-color: #fff;
  border-bottom: 1px solid #e4e4e4;

  .container {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .logo {
      height: 132px;
      width: 200px;
      background: url('@/assets/images/logo.png') no-repeat center 18px /
        contain;
      text-indent: -9999px;
    }

    a {
      display: flex;
      justify-content: center;
      align-items: flex-end;
      gap: 3px;
      width: 150px;
      font-size: 16px;
      margin-right: 38px;
      margin-top: 15px;

      .el-icon {
        color: $xtxColor;
        vertical-align: middle;

        &:last-child {
          margin-left: -8px;
        }
      }
    }
  }
}

.login-section {
  position: relative;
  height: 488px;
  background: url('@/assets/images/login-bg.png') no-repeat 50% / cover;

  .account-box {
    width: 380px;
    background-color: #fff;
    min-height: 400 px;
    position: absolute;
    left: 50%;
    top: 54px;
    transform: translateX(100px);
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.15);

    :deep(.el-tabs) {
      .el-tabs__header {
        width: 100%;
        margin-bottom: 0;
        padding: 0 15px;
        align-items: center;
        border-bottom: 1px solid #f5f5f5;
        height: 55px;

        .el-tabs__nav {
          width: 100%;
          text-align: center;
          display: flex;
          justify-content: space-between;
        }

        .el-tabs__nav-wrap::after {
          display: none;
        }

        .el-tabs__item {
          transition: all 0.2s;
          width: 50%;
          line-height: 18px;
          border-right: 1px solid #f5f5f5;
          text-align: left;
          font-size: 18px;

          &:nth-child(3) {
            border-right: none;
            text-align: right;
          }

          &.is-active {
            font-weight: 700;
          }
        }

        .el-tabs__active-bar {
          display: none;
        }
      }
    }

    .toggle {
      padding: 15px 40px;
      text-align: right;
      color: $xtxColor;
      .el-icon {
        vertical-align: middle;
        font-size: 16px;
      }
    }

    .form {
      padding: 0 40px;

      :deep(.el-input-group__prepend) {
        width: 34px;
        height: 34px;
        background-color: #cfcdcd;
        color: #fff;
      }

      .el-input {
        &:focus {
          border: 1px solid $xtxColor;
        }

        .el-icon {
          font-size: 18px;
        }
      }

      .checkbox {
        font-size: 14px;
        line-height: 14px;
        height: 14px;
        vertical-align: middle;
        :deep(.el-checkbox__label) {
          span {
            display: flex;
            align-items: center;
          }
        }
        .el-tag {
          padding: 0;
          background-color: #fff;
          border: none;
          font-size: 14px;
          color: #069;
          vertical-align: middle;
        }
      }
    }

    .action {
      padding: 0px 40px 20px;
      display: flex;
      justify-content: flex-end;
      align-items: center;

      .button {
        color: #999;
        transition: all 0.15s;

        &:first-child {
          margin-right: 10px;
        }

        &:hover {
          color: $xtxColor;
        }
      }
    }
  }
}

.login-footer {
  background-color: #fff;
  height: 160px;
  padding: 50px 0;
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
        border-left: 1px solid #ccc;
      }
    }
  }
}
</style>
