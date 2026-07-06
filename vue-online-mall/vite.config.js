import { fileURLToPath, URL } from 'node:url'
import postCssPxToViewport from 'postcss-px-to-viewport-8-plugin'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import ElementPlus from 'unplugin-element-plus/vite'

import Icons from 'unplugin-icons/vite'
import IconsResolver from 'unplugin-icons/resolver'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [
    vue(),
    vueDevTools(),
    AutoImport({
      resolvers: [ElementPlusResolver({ importStyle: 'sass' })]
    }),
    Components({
      resolvers: [
        ElementPlusResolver({ importStyle: 'sass' }),
        IconsResolver({
          enabledCollections: ['ep']
        })
      ]
    }),
    ElementPlus({
      useSource: true
    }),
    Icons({
      autoInstall: true
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },

  // 配置本地开发服务器代理
  server: {
    proxy: {
      '/api': {
        target: 'https://pcapi-xiaotuxian-front-devtest.itheima.net', // 目标后端服务器
        changeOrigin: true, // 允许跨域
        rewrite: (path) => path.replace(/^\/api/, '') // 路径重写
      }
    }
  },

  css: {
    // postcss: {
    //   plugins: [
    //     postCssPxToViewport({
    //       unitToConvert: 'px',
    //       viewportWidth: 1920,
    //       unitPrecision: 4,
    //       propList: ['*'],
    //       viewportUnit: 'vw',
    //       fontViewportUnit: 'vw',
    //       selectorBlackList: ['.ignore-vw'],
    //       minPixelValue: 2,
    //       mediaQuery: false,
    //       exclude: [/node_modules/]
    //     })
    //   ]
    // }, // 👈 【核心修复】就是这里！帮你补上了关闭 postcss 的右花括号和逗号

    preprocessorOptions: {
      scss: {
        // 自动导入
        additionalData: `
        @use "@/styles/element/index.scss" as *;
        @use "@/styles/var.scss" as *;
        `
      }
    }
  }
})
