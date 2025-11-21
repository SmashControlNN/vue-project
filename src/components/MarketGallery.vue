<script setup>
const marketMok = [
  {
    id: 1,
    title: 'Курс по Python',
    description: 'Курс по Python',
    price: 1000,
    image: '/python.jpg'
  },
  {
    id: 2,
    title: 'Курс по JavaScript',
    description: 'Курс по JavaScript',
    price: 1000,
    image: '/javascript.jpg'
  },
  {
    id: 3,
    title: 'Курс по React',
    description: 'Курс по React',
    price: 1000,
    image: '/react.jpg'
  },
  {
    id: 4,
    title: 'Курс по Vue',
    description: 'Курс по Vue',
    price: 1000,
    image: '/vue.jpg'
  },
  {
    id: 5,
    title: 'Курс по Angular',
    description: 'Курс по Angular',
    price: 1000,
    image: '/angular.jpg'
  }
]
</script>

<template>
<div class="market-wrapper">
  <div class="market-line">
    <div v-for="course in marketMok" :key="course.id" class="market-item">
      <div class="market-item-title">
        {{ course.title }}
      </div>
      <div class="market-item-description">
        {{ course.description }}
      </div>
      <div class="market-item-price">
        {{ course.price }}
      </div>
    </div>
  </div>
</div>
</template>

<style scoped>
.market-wrapper {
  width: 100%;
}
.market-line {
  display: flex;
  gap: 1rem;
  flex-direction: row;
  overflow-y: hidden;
}
.market-line::-webkit-scrollbar {
  width: 33px;
}
.market-line::-webkit-scrollbar-thumb {
  background: #7744cf;
  border-radius: 6px;
  width: 3px;
}
.market-line::-webkit-scrollbar-thumb:hover {
  background: var(--tg-theme-button-text-color);
}
.market-item {
  font-family: 'Montserrat', sans-serif;
  flex: 0 0 auto;
  width: 150px;
  height: 170px;
  padding: 0.5rem;
  margin-bottom: 1rem;
  border-radius: 1rem;
  background: #7744cf;
  color: white;
}
</style>