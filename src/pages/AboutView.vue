<script setup>

import { onMounted } from 'vue'
import { useProfilesRepository } from '@/composables/useProfilesRepository'

// Получаем из composable состояние и функцию
const { profiles, loading, error, fetchProfiles } = useProfilesRepository()

// Загружаем профили при монтировании компонента
onMounted(() => {
  fetchProfiles()
})

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('ru-RU', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',

  }).format(date);
};
</script>

<template>
  <div class="about">
    <ul>
      <li v-for="profile in profiles" :key="profile.id">
        <div class="created-at">
          <pre>{{ profile.full_name }}</pre>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.about {
  background-color: white;
  color: #2c3e50;
  height: 100%;
  flex-grow: 1;
}
</style>