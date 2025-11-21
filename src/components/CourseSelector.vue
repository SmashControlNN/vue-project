<!-- components/CourseSelector.vue -->
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useCoursesRepository } from '@/composables/useCoursesRepository'
import type { Course } from '@/composables/useCoursesRepository'
import { BookCheck, BookDashed } from 'lucide-vue-next'

const emit = defineEmits<{
  select: [courseId: number]
}>()

const { getCourses, deleteCourse } = useCoursesRepository()
const courses = ref<Course[]>([])
const loading = ref(false)
const searchQuery = ref('')

onMounted(async () => {
  await loadCourses()
})

async function loadCourses() {
  loading.value = true
  const authorId = 1 // TODO: useAuth()
  const result = await getCourses({
    authorId,
    search: searchQuery.value
  })
  courses.value = result.data
  loading.value = false
}

async function handleDelete(courseId: number) {
  if (confirm('Удалить курс?')) {
    await deleteCourse(courseId)
    await loadCourses()
  }
}
</script>

<template>
  <div class="course-selector">
    <div class="search-bar">
      <input
        v-model="searchQuery"
        @input="loadCourses"
        placeholder="Поиск курсов..."
        type="search"
      />
    </div>

    <div v-if="loading" class="loading">Загрузка...</div>

    <div v-else class="course-list">
      <div
        v-for="course in courses"
        :key="course.id"
        class="course-edit-item"
      >
        <div class="course-info">
          <h3>{{ course.title }}</h3>
          <p>{{ course.description }}</p>
          <div class="published-icons">
            <div v-if="course.is_published" class="published">
              <BookCheck />
            </div>
            <div v-else class="draft">
              <BookDashed />
            </div>
          </div>
        </div>
        <div class="actions">
          <button @click="emit('select', course.id)">
            Редактировать
          </button>
          <button @click="handleDelete(course.id)" class="danger">
            Удалить
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<style>
.course-selector {
  background-color: var(--tg-theme-bg-color);
  color: var(--tg-theme-text-color);
  border-radius: 8px;
  box-sizing: border-box;
  margin: 0 auto;
}

.search-bar input[type="search"] {
  width: 100%;
  padding: 8px 12px;
  font-size: 16px;
  border: 1px solid var(--tg-theme-hint-color);
  border-radius: 8px;
  background-color: var(--tg-theme-secondary-bg-color);
  color: var(--tg-theme-text-color);
  box-sizing: border-box;
  outline: none;
}

.search-bar input[type="search"]::placeholder {
  color: var(--tg-theme-hint-color);
}

.loading {
  color: var(--tg-theme-hint-color);
  text-align: center;
  padding: 20px 0;
}

.course-list {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.course-edit-item {
  background-color: var(--tg-theme-secondary-bg-color);
  padding: 0.5rem;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.course-info h3 {
  margin: 0 0 4px 0;
  font-size: 18px;
  color: var(--tg-theme-text-color);
}

.course-info p {
  margin: 0 0 8px 0;
  font-size: 14px;
  color: var(--tg-theme-hint-color);
}

.status {
  font-size: 12px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 10px;
  user-select: none;
  display: inline-block;
}

.status.published {
  background-color: #31c759;
  color: white;
}

.status.draft {
  background-color: #c7c7c7;
  color: #555;
}

.actions {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.actions button {
  font-size: 14px;
  padding: 6px 12px;
  margin-left: 8px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  user-select: none;
  transition: background-color 0.2s ease;
}

.actions button:hover {
  opacity: 0.85;
}

.actions button:first-child {
  background-color: var(--tg-theme-button-color);
  color: var(--tg-theme-button-text-color);
}

.actions button.danger {
  background-color: var(--tg-theme-destructive-text-color, #e55353);
  color: white;
}
.published-icons {
  display: flex;
  justify-content: start;
  align-items: center;
  height: 1.5rem;
}
.published-icons .published {
  color: #42b983;
}
.published-icons .draft {
  color: orange;
}
</style>
