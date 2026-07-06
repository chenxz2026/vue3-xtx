<script setup>
import { defineProps } from 'vue'

const props = defineProps({
  list: {
    type: Object
  }
})
</script>

<template>
  <div class="category-children-hover" v-if="list">
    <div class="container">
      <ul>
        <li v-for="child in list.children" :key="child.id">
          <RouterLink :to="`/category/sub/${child.id}`">
            <img v-img-lazy="child.picture" alt="" />
            <p>{{ child.name }}</p>
          </RouterLink>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped lang="scss">
.category-children-hover {
  position: absolute;
  z-index: 1000;
  left: 0;
  bottom: 0;
  transform: translateY(100%) scaleY(0);
  transition: all 0.6s 0.3s;
  background-color: #fff;
  width: 100%;
  opacity: 0;
  box-shadow: rgba(0, 0, 0, 0.2) 0px 3px 8px;

  &:hover {
    opacity: 1;
    transform: translateY(100%) scaleY(1);
  }

  ul {
    display: flex;
    padding: 0 32px;
    flex-wrap: wrap;
    min-height: 160px;

    li {
      width: 168px;
      height: 160px;

      &:hover {
        a p {
          color: $xtxColor;
        }
      }
    }

    a {
      display: block;
      text-align: center;
      font-size: 16px;

      img {
        width: 100px;
        height: 100px;
        background: none;
      }

      p {
        line-height: 40px;
        color: #666;
      }
    }
  }
}
</style>
