<script setup>
import { computed } from 'vue'
import { useMiniApp } from 'vue-tg'
import { useTheme } from 'vue-tg'
import { useViewport } from 'vue-tg'

const viewport = useViewport()

const { initDataUnsafe, platform } = useMiniApp()
const { colorScheme } = useTheme()

const user = computed(() => {
  return initDataUnsafe?.user || {}
})
</script>

<template>
  <div class="user-main">
    Some Text
    <p>ID: {{ user.id }}</p>
    <p>Имя: {{ user.first_name }}</p>
    <p>Никнейм: {{ user.username }}</p>
    <p>Язык: {{ user.language_code }}</p>
    <img v-if="user.photo_url" :src="user.photo_url" alt="Фото" />
    <p>Платформа: {{ platform }}</p>
    <p>Схема цветов: {{ colorScheme }}</p>
    <div>Ширина экрана:
      <pre>{{ viewport }}</pre>
    </div>

  </div>
</template>

<style scoped>
.user-main {
  flex-grow: 1;
  background: rgba(7, 27, 55, 0.65);
  color: #fff;
}
</style>