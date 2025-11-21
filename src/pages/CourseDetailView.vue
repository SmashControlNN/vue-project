<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getCourseById, getLessonsByCourse } from '@/services/supabaseService'
import { ArrowBigLeft } from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const course = ref(null)
const lessons = ref([])
const loading = ref(true)

onMounted(async () => {
  loading.value = true
  const courseId = parseInt(route.params.courseId) // Преобразовать в число

  console.log('Загрузка курса с ID:', courseId)

  course.value = await getCourseById(courseId)
  console.log('Курс загружен:', course.value)

  lessons.value = await getLessonsByCourse(courseId)
  console.log('Уроки загружены:', lessons.value)

  loading.value = false
})

const goToLesson = (lessonId) => {
  router.push({
    name: 'LessonDetail',
    params: {
      courseId: route.params.courseId,
      lessonId: lessonId.toString() // Преобразовать в строку
    }
  })
}

</script>

<template>
  <div class="course-detail">
    <div class="course-lessons-list">
      <div v-if="course" class="course-header">
        <h1>{{ course.title }}</h1>
        <p>{{ course.description }}</p>
      </div>
      <div class="lessons-section">
        <div
          v-for="lesson in lessons"
          :key="lesson.id"
          class="lesson-item"
          @click="goToLesson(lesson.id)"
        >
          <div class="lesson-number">{{ lesson.order_index }}</div>
          <div class="lesson-content">
            <h3>{{ lesson.title }}</h3>
            <p>{{ lesson.description }}</p>
          </div>
        </div>
      </div>
      <div class="loading-lessons">
        <div v-if="loading" class="loading">Загрузка...</div>
        <div v-if="!loading && lessons.length === 0" class="empty">
          Уроков не найдено
          <p class="debug-info">
            courseId: {{ route.params.courseId }} | Загружено уроков: {{ lessons.length }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.course-detail {
  padding: 1rem;
  background: var(--tg-theme-bg-color, #2c3e50);
  height: 100%;
  flex-grow: 1;
  display: flex;
  flex-wrap: wrap;
  justify-content: start;
  align-items: start;
  gap: 1rem;
  position: relative;
}

.course-header {
  color: var(--tg-theme-text-color);
  margin-bottom: 40px;
}

.lesson-item {
  background: var(--tg-theme-secondary-bg-color);
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  cursor: pointer;
  border-radius: 2rem;
  border-bottom: 4px solid var(--tg-theme-section-separator-color);
  margin-bottom: 0.5rem;
}

.lesson-number {
  background-color: #7744cf;
  color: white;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  flex-shrink: 0;
}

.lesson-content {
  color: var(--tg-theme-text-color);
  flex: 1;
}

.loading, .empty {
  text-align: center;
  padding: 40px;
  font-size: 16px;
  color: #999;
}

.debug-info {
  font-size: 12px;
  color: #bbb;
  margin-top: 10px;
}
</style>
