<!-- components/CourseForm.vue -->
<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useCourseForm } from '@/composables/useCourseForm'
import { useCoursesRepository } from '@/composables/useCoursesRepository'
import type { Course } from '@/composables/useCoursesRepository'

interface Props {
  mode: 'create' | 'edit'
  courseId?: number
}

const props = defineProps<Props>()
const emit = defineEmits<{
  success: [course: Course]
  cancel: []
}>()

const { form, errors, validate, resetForm, isValid } = useCourseForm()
const {
  getCourseById,
  getCategories,
  getTags,
  createCourse,
  updateCourse,
  updateCourseTags,
  loading,
  error
} = useCoursesRepository()

const categories = ref([])
const tags = ref([])
const selectedTags = ref<number[]>([])

// Загрузка справочников
onMounted(async () => {
  categories.value = await getCategories()
  tags.value = await getTags()

  // Если режим редактирования, загружаем курс
  if (props.mode === 'edit' && props.courseId) {
    await loadCourse()
  }
})

async function loadCourse() {
  if (!props.courseId) return

  const course = await getCourseById(props.courseId)
  if (course) {
    Object.assign(form.value, course)
    selectedTags.value = course.tags?.map(t => t.id) || []
  }
}

async function handleSubmit() {
  if (!validate()) return

  const authorId = 1 // TODO: получить из useAuth()

  let result
  if (props.mode === 'create') {
    result = await createCourse(form.value, authorId)
  } else {
    result = await updateCourse(props.courseId!, form.value)
  }

  if (result) {
    // Обновляем теги
    await updateCourseTags(result.id, selectedTags.value)
    emit('success', result)
    if (props.mode === 'create') {
      resetForm()
    }
  }
}

// Автогенерация slug из title
watch(() => form.value.title, (newTitle) => {
  if (props.mode === 'create') {
    form.value.slug = newTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }
})
</script>

<template>
  <div class="course-form">
    <h2>{{ mode === 'create' ? 'Создание курса' : 'Редактирование курса' }}</h2>

    <form @submit.prevent="handleSubmit">
      <!-- Название -->
      <div class="field" :class="{ error: errors.title }">
        <label>Название *</label>
        <input v-model="form.title" type="text" />
        <span v-if="errors.title" class="error-msg">{{ errors.title }}</span>
      </div>

      <!-- Slug -->
      <div class="field" :class="{ error: errors.slug }">
        <label>Slug *</label>
        <input v-model="form.slug" type="text" />
        <span v-if="errors.slug" class="error-msg">{{ errors.slug }}</span>
      </div>

      <!-- Описание -->
      <div class="field">
        <label>Описание</label>
        <textarea v-model="form.description" rows="4"></textarea>
      </div>

      <!-- Категория -->
      <div class="field">
        <label>Категория</label>
        <select v-model="form.category_id">
          <option :value="null">-- Без категории --</option>
          <option v-for="cat in categories" :key="cat.id" :value="cat.id">
            {{ cat.name }}
          </option>
        </select>
      </div>

      <!-- Теги -->
      <div class="field">
        <label>Теги</label>
        <div class="tags-selector">
          <label v-for="tag in tags" :key="tag.id" class="tag-item">
            <input
              type="checkbox"
              :value="tag.id"
              v-model="selectedTags"
            />
            <span>{{ tag.name }}</span>
          </label>
        </div>
      </div>

      <!-- Уровень -->
      <div class="field">
        <label>Уровень сложности</label>
        <select v-model="form.difficulty_level">
          <option value="beginner">Начальный</option>
          <option value="intermediate">Средний</option>
          <option value="advanced">Продвинутый</option>
        </select>
      </div>

      <!-- URL изображения -->
      <div class="field">
        <label>URL изображения</label>
        <input v-model="form.image_url" type="url" />
      </div>

      <!-- Опубликовать -->
      <div class="field checkbox">
        <label class="checkbox item">
          <input type="checkbox" v-model="form.is_published" />
          <span>Опубликовать сразу</span>
        </label>
      </div>

      <!-- Кнопки -->
      <div class="actions">
        <button
          type="submit"
          class="btn-primary"
          :disabled="!isValid || loading"
        >
          {{ loading ? 'Сохранение...' : (mode === 'create' ? 'Создать' : 'Обновить') }}
        </button>
        <button
          type="button"
          class="btn-secondary"
          @click="emit('cancel')"
        >
          Отмена
        </button>
      </div>

      <div v-if="error" class="error-banner">{{ error }}</div>
    </form>
  </div>
</template>

<style scoped>
.course-form {
  background: var(--tg-theme-bg-color);
  display: flex;
  flex-direction: column;
}

.field {
  margin-bottom: 1rem;
  border-radius: 0.5rem;
  display: flex;
  flex-direction: column;
}
.field label {
  font-size: small;
  font-weight: bold;
}
.field input, textarea, select {
  padding: 0.5rem;
  border: 1px solid #42b983;
  border-radius: 0.5rem;
}

.field.error input,
.field.error textarea,
.field.error select {
  border-color: #ef4444;
}

.error-msg {
  color: #ef4444;
  font-size: 12px;
  margin-top: 4px;
}

.tags-selector {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag-item {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  background: #374151;
  border-radius: 4px;
  cursor: pointer;
}

.actions {
  display: flex;
  gap: 12px;
  margin-top: 24px;
}

.error-banner {
  margin-top: 16px;
  padding: 12px;
  background: #fef2f2;
  color: #dc2626;
  border-radius: 6px;
}
.checkbox {
  display: flex;
  flex-direction: row;
  justify-content: start;
  align-items: center;
  gap: 0.5rem;
}

</style>
