import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('@/views/layout/index.vue'),
      children: [
        {
          path: '',
          component: () => import('@/views/home/index.vue') //home
        },
        {
          path: 'category/:id',
          component: () => import('@/views/category/index.vue') //一级导航
        },
        {
          path: 'category/sub/:id',
          component: () => import('@/views/subcategory/index.vue') //二级导航
        },
        {
          path: 'detail/:id',
          component: () => import('@/views/prodetail/index.vue')
        },
        {
          path: 'cartlist',
          component: () => import('@/views/cartlist/index.vue')
        },
        {
          path: 'checkout',
          component: () => import('@/views/checkout/index.vue')
        },
        {
          path: 'pay',
          component: () => import('@/views/pay/index.vue')
        },
        {
          path: 'member',
          component: () => import('@/views/member/index.vue'),
          redirect: '/member/user',
          children: [
            {
              path: 'user',
              component: () =>
                import('@/views/member/components/MemberInfo.vue')
            },
            {
              path: 'order',
              component: () =>
                import('@/views/member/components/MemberOrder.vue')
            }
          ]
        }
      ]
    },
    {
      path: '/login',
      component: () => import('@/views/login/index.vue')
    }
  ],
  scrollBehavior() {
    return {
      top: 0
    }
  }
})

export default router
