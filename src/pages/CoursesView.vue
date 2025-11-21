<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { FilePenLine } from 'lucide-vue-next'

import { getCourses } from '@/services/supabaseService'
import CourseCard from '@/components/CourseCard.vue'
import MarketGallery from "@/components/MarketGallery.vue";

onMounted(async () => {
  courses.value = await getCourses()
})


const courses = ref([])

const searchQuery = ref('')
const filteredCourses = computed(() => {
  return courses.value.filter(course => {
    return course.title.toLowerCase().includes(searchQuery.value.toLowerCase())
  })
})

const router = useRouter()
const goToCourseEditor = () => {
  router.push('/course-editor')
}
</script>

<template>
  <div class="courses-view">
    <div class="courses-container">
      <div class="courses-menu">
        <div class="courses-list-title">
          Список курсов
        </div>
        <div class="courses-search">
          <input
              type="text"
              placeholder="Поиск"
              v-model="searchQuery"
          />
        </div>
      </div>
      <div class="link-to-course-editor-button" @click="goToCourseEditor">
        <div class="button-icon">
          <FilePenLine />
        </div>
        <div class="button-title">
          Редактор курсов
        </div>
      </div>
      <div class="gallery-wrapper">

        <MarketGallery />
      </div>
      <div v-for="course in filteredCourses" :key="course.id" class="course-item">
        <CourseCard :course="course" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.courses-view {
  padding: 1rem;
  background: var(--tg-theme-bg-color, #2c3e50);
  height: 100%;
  flex-grow: 1;
  //display: flex;
  flex-wrap: wrap;
  justify-content: start;
  align-items: start;
  gap: 1rem;
}
.gallery-wrapper{
  width: 100%;
}
.courses-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: start;
  align-items: start;
  gap: 1rem;
}
.course-item {
  width: 100%;
}
.courses-menu {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 1rem;
}
.courses-list-title {
  font-size: 1rem;
  font-weight: bold;
  color: var(--tg-theme-text-color, #fff);
}
.courses-search {
  display: flex;
  align-items: center;
}
.courses-search input {
  padding: 0.5rem;
  border-radius: 2rem;
  border: none;
  outline: none;
  background: var(--tg-theme-secondary-bg-color, #1a2a3a);
  color: var(--tg-theme-text-color, #fff);
}
.link-to-course-editor-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.5rem;
  border-radius: 2rem;
  background: var(--tg-theme-button-color, #4a90d6);
  color: var(--tg-theme-text-color, #fff);
}
.link-to-course-editor-button .button-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;

}
.link-to-course-editor-button .button-title {
}

.link-to-course-editor-button:hover {
  cursor: pointer;
  background: var(--tg-theme-button-text-color, #357abd);
  color: var(--tg-theme-button-color, #4a90d6);
}
</style>