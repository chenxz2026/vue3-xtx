<script setup>
defineProps({
  item: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <RouterLink :to="`/detail/${item.id}`" class="good-item">
    <img v-img-lazy="item.picture" alt="" />
    <p class="name ellipsis">{{ item.name }}</p>
    <p class="desc ellipsis">{{ item.desc }}</p>
    <p class="price">¥{{ item.price }}</p>
  </RouterLink>
</template>

<style scoped lang="scss">
.good-item {
  display: block;
  width: 220px;
  // height: 300px;
  padding: 20px 30px;
  transition: all 0.5s;
  overflow: hidden;
  position: relative;
  text-align: center;

  &:hover {
    transform: translate3d(0px, -3px, 0px);
    box-shadow: rgba(0, 0, 0, 0.2) 0px 3px 8px;
  }

  img {
    display: block;
    width: 160px;
    height: 160px;
    object-fit: cover;
    margin: 0 auto;
  }

  .name {
    font-size: 16px;
    margin-top: 10px;
    max-width: 200px;
  }

  .desc {
    font-size: 14px;
    height: 19px;
    color: #999;
    margin-top: 10px;
  }

  .price {
    color: $priceColor;
    font-size: 20px;
    margin-top: 10px;
    margin-top: 10px;
  }
}
</style>
