<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getLessonById, getLessonBlocks, getLessonsByCourse } from '@/services/supabaseService'
import QuestionCard from '@/components/QuestionCard.vue'

const route = useRoute()
const router = useRouter()
const lesson = ref(null)
const lessonBlocks = ref([])
const allLessons = ref([])
const loading = ref(true)

const currentLessonIndex = computed(() => {
  return allLessons.value.findIndex(l => l.id === parseInt(route.params.lessonId))
})

const prevLessonId = computed(() => {
  return currentLessonIndex.value > 0 ? allLessons.value[currentLessonIndex.value - 1].id : null
})

const nextLessonId = computed(() => {
  return currentLessonIndex.value < allLessons.value.length - 1 ?
    allLessons.value[currentLessonIndex.value + 1].id : null
})

onMounted(async () => {
  loading.value = true
  const { courseId, lessonId } = route.params

  // Загрузить текущий урок
  lesson.value = await getLessonById(lessonId)

  // Загрузить блоки контента урока
  lessonBlocks.value = await getLessonBlocks(lessonId)

  // Загрузить все уроки курса для навигации
  allLessons.value = await getLessonsByCourse(courseId)

  loading.value = false
})

const goBack = () => {
  router.push({
    name: 'CourseDetail',
    params: { courseId: route.params.courseId }
  })
}

const previousLesson = () => {
  if (prevLessonId.value) {
    router.push({
      name: 'LessonDetail',
      params: {
        courseId: route.params.courseId,
        lessonId: prevLessonId.value
      }
    })
  }
}

const nextLesson = () => {
  if (nextLessonId.value) {
    router.push({
      name: 'LessonDetail',
      params: {
        courseId: route.params.courseId,
        lessonId: nextLessonId.value
      }
    })
  }
}
</script>

<template>
  <div class="lesson-detail">
    <div v-if="lesson" class="lesson-body">
      <div class="lesson-content">
        <div class="lesson-title">
          {{lesson.order_index}}. {{ lesson.title }}
        </div>
        <div
          v-for="block in lessonBlocks"
          :key="block.id"
          class="content-block"
          :class="block.type"
        >
          <!-- Текстовый блок -->
          <div v-if="block.type === 'text'" class="text-block">
            <p>{{ block.content }}</p>
          </div>

          <!-- Блок с изображением -->
          <div v-else-if="block.type === 'image'" class="image-block">
            <img :src="block.media_url" :alt="block.content">
            <p v-if="block.title" class="caption">{{ block.title }}</p>
          </div>

          <!-- Видео блок -->
          <div v-else-if="block.type === 'video'" class="video-block">
            <iframe
              :src="block.content"
              allowfullscreen
            ></iframe>
          </div>

          <!-- Заголовок блока -->
          <div v-else-if="block.type === 'heading'" class="heading-block">
            <p>{{ block.content }}</p>
          </div>
        </div>
      </div>
    </div>

    <div v-if="loading" class="loading">Загрузка...</div>

    <div v-if="!loading" class="lesson-navigation">
      <button
        @click="previousLesson"
        :disabled="!prevLessonId"
        class="nav-button"
      >
        ← Предыдущий урок
      </button>
      <button
        @click="nextLesson"
        :disabled="!nextLessonId"
        class="nav-button"
      >
        Следующий урок →
      </button>
    </div>
  </div>
</template>


<style scoped>
.lesson-detail {
  background: var(--tg-theme-bg-color);
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}
.lesson-title {
  margin: 0.5rem;
  color: var(--tg-theme-text-color);
  font-weight: bold;
}

.lesson-body {
  display: flex;
  flex-direction: column;

}

.lesson-content {
  padding: 0.5rem;
}

.content-block {
  line-height: 1.6;
}

.text-block {
  text-indent: 1rem;
  padding: 0.5rem;
  color: var(--tg-theme-text-color);
  font-size: 16px;
}

.image-block {
  text-align: center;
}

.image-block img {
  width: 100%;
  max-width: 400px;
  height: auto;
  border-radius: 8px;
  margin-bottom: 10px;
}

.image-block .caption {
  color: #666;
  font-size: 14px;
  font-style: italic;
  margin: 0;
}

.video-block {
  position: relative;
  padding-bottom: 56.25%;
  height: 0;
  overflow: hidden;
  border-radius: 8px;
}

.video-block iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 8px;
}

.heading-block {
  font-weight: bold;
  font-size: 22px;
  padding: 0.5rem;
  border-left: 3px solid #42b983;
  color: var(--tg-theme-text-color);
}

.lesson-navigation {
  display: flex;
  gap: 20px;
  justify-content: center;
  padding: 1rem;
}

.nav-button {
  padding: 12px 24px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.3s;
}

.nav-button:hover:not(:disabled) {
  background-color: #0056b3;
}

.nav-button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.loading {
  text-align: center;
  padding: 40px;
  font-size: 16px;
  color: #999;
}
</style>
