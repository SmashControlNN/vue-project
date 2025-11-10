<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from '@/services/supabaseClient'
const profiles = ref([])
async function getProfiles() {
  const { data } = await supabase.from('profiles').select()
  profiles.value = data
}
onMounted(() => {
   getProfiles()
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
        <div class="created-at">{{ profile.name }}</div>
        <div class="name">{{ formatDate(profile.created_at) }}</div>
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