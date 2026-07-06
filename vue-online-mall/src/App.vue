<template>
  <router-view></router-view>
</template>

<!-- 
1.修改默认颜色 element-plus 
2.useScroll from vueuse/core {x,y,isScrolling} 滑动距离
                                                判断是否进入视窗的函数
3.✨ iconfont变粗黑魔法：利用文字描边，0.5px 可以根据需要调整，currentColor 表示跟随字体颜色
-webkit-text-stroke: 0.5px currentColor;
4.router-link-exact-active 复习一下 , 以及和模糊匹配的区别';
  onBeforeRouteUpdate 新钩子函数, 解决复用问题, 常见于一级导航,  
  这里很重要
  :key="$route.fullPath" 也能解决, 但会影响性能, 因为部分组件需要复用
5.scrollBehavior 路由切换时的指定滚动位置
  路由守卫 需要复习
6. &yen; 等同于¥
7.useMouseInElement 返回 elementX/y isOutside 是响应式的. mousemove(e), 用e也能做
8. transition: all 0.4s 0.2s; 这样可以实现自身悬浮不消失 transition-delay: 0.2s;
    //正向延迟.2s, 反向也是延迟两秒
   // 只是y方向上放大和平移
   transform: translateY(-200px) scaleY(0);
   记得reduce, every , findIndex, filter
9.pinia内部是ref对象需要.value, 但是导出之后就不需要.value了
-->
