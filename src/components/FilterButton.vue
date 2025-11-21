<script setup>
import { FolderTree } from 'lucide-vue-next'
</script>

<template>
  <div class="filter-button">
    <div class="button-title">
      Фильтр
    </div>
    <div class="button-icon">
      <FolderTree />
    </div>
  </div>
</template>

<style scoped>
.filter-button {
  background: var(--tg-theme-button-color, #4a90d6);
  color: var(--tg-theme-text-color, #fff);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.3rem 0.7rem;
  border-radius: 2rem;
  gap: 0.5rem;
}
.button-title {
  font-size: 1rem;
}
.button-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}
.popup {
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: 10;
  transform: translate(-50%, -50%);
  background: var(--tg-theme-bg-color, #2c3e50);
  color: var(--tg-theme-text-color, #fff);
  padding: 1rem;
  border-radius: 10px;
}
</style>