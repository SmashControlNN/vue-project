<!-- components/LessonEditor.vue -->
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useCoursesRepository } from '@/composables/useCoursesRepository'
import { useLessonsRepository, type LessonBlock } from '@/composables/useLessonsRepository'

const { getCourses } = useCoursesRepository()
const {
  getLessonsByCourse,
  getLessonById,
  createLesson,
  updateLesson,
  saveLessonBlocks
} = useLessonsRepository()

// Состояние
const mode = ref<'list' | 'create' | 'edit'>('list')
const courses = ref([])
const selectedCourseId = ref<number | null>(null)
const lessons = ref([])
const selectedLessonId = ref<number | null>(null)

// Форма урока
const lessonForm = ref({
  title: '',
  description: '',
  order_index: 1,
  has_test: false
})

// Блоки контента
const blocks = ref<LessonBlock[]>([])

onMounted(async () => {
  const authorId = 1 // TODO: useAuth()
  const result = await getCourses({ authorId })
  courses.value = result.data
})

// Загрузить уроки курса
async function loadLessons() {
  if (!selectedCourseId.value) return
  lessons.value = await getLessonsByCourse(selectedCourseId.value)
}

// Редактировать урок
async function editLesson(lessonId: number) {
  const lesson = await getLessonById(lessonId)
  if (lesson) {
    selectedLessonId.value = lesson.id
    lessonForm.value = {
      title: lesson.title,
      description: lesson.description || '',
      order_index: lesson.order_index,
      has_test: lesson.has_test || false
    }
    blocks.value = lesson.blocks || []
    mode.value = 'edit'
  }
}

// Добавить блок
function addBlock(type: LessonBlock['type']) {
  blocks.value.push({
    type,
    content: '',
    media_url: null,
    order_index: blocks.value.length
  })
}

// Удалить блок
function removeBlock(index: number) {
  blocks.value.splice(index, 1)
  // Переиндексируем
  blocks.value.forEach((block, i) => {
    block.order_index = i
  })
}

// Переместить блок
function moveBlock(index: number, direction: 'up' | 'down') {
  const newIndex = direction === 'up' ? index - 1 : index + 1
  if (newIndex < 0 || newIndex >= blocks.value.length) return

  const temp = blocks.value[index]
  blocks.value[index] = blocks.value[newIndex]
  blocks.value[newIndex] = temp

  // Обновляем order_index
  blocks.value.forEach((block, i) => {
    block.order_index = i
  })
}

// Сохранить урок
async function saveLesson() {
  if (!lessonForm.value.title.trim()) {
    alert('Введите название урока')
    return
  }

  let lessonId = selectedLessonId.value

  if (mode.value === 'create') {
    // Создание
    const payload = {
      ...lessonForm.value,
      course_id: selectedCourseId.value!
    }
    const result = await createLesson(payload)
    if (result) {
      lessonId = result.id
    }
  } else {
    // Обновление
    await updateLesson(lessonId!, lessonForm.value)
  }

  if (lessonId) {
    // Сохраняем блоки
    await saveLessonBlocks(lessonId, blocks.value)
    alert('Урок сохранен!')
    mode.value = 'list'
    await loadLessons()
  }
}
</script>

<template>
  <div class="lesson-editor">
    <!-- Список уроков -->
    <div v-if="mode === 'list'" class="lesson-list-view">
      <h2>Редактор уроков</h2>

      <!-- Выбор курса -->
      <div class="field сщгкыу">
        <label>Выберите курс</label>
        <select v-model="selectedCourseId" @change="loadLessons">
          <option :value="null">-- Выберите курс --</option>
          <option v-for="course in courses" :key="course.id" :value="course.id">
            {{ course.title }}
          </option>
        </select>
      </div>

      <!-- Кнопка создания -->
      <button
        v-if="selectedCourseId"
        @click="mode = 'create'"
        class="btn-primary"
      >
        + Создать урок
      </button>

      <!-- Список уроков -->
      <div v-if="selectedCourseId && lessons.length" class="lessons">
        <div
          v-for="lesson in lessons"
          :key="lesson.id"
          class="lesson-item"
        >
          <div>
            <strong>{{ lesson.order_index }}. {{ lesson.title }}</strong>
            <p>{{ lesson.description }}</p>
          </div>
          <button class="btn-primary" @click="editLesson(lesson.id)">
            Редактировать
          </button>
        </div>
      </div>
    </div>

    <!-- Форма создания/редактирования -->
    <div v-else class="lesson-form-view">
      <h2>{{ mode === 'create' ? 'Создание урока' : 'Редактирование урока' }}</h2>

      <!-- Название -->
      <div class="field">
        <label>Название *</label>
        <input v-model="lessonForm.title" type="text" />
      </div>

      <!-- Описание -->
      <div class="field">
        <label>Описание</label>
        <textarea v-model="lessonForm.description" rows="3"></textarea>
      </div>

      <!-- Порядковый номер -->
      <div class="field">
        <label>Порядковый номер</label>
        <input v-model.number="lessonForm.order_index" type="number" min="1" />
      </div>

      <!-- Есть тест -->
      <div class="field checkbox">
        <label>
          <input type="checkbox" v-model="lessonForm.has_test" />
          <span>Есть тест</span>
        </label>
      </div>

      <hr />

      <!-- Блоки контента -->
      <div class="content-blocks">
        <h3>Блоки контента</h3>

        <!-- Кнопки добавления блоков -->
        <div class="block-types">
          <button @click="addBlock('heading')" type="button">Заголовок</button>
          <button @click="addBlock('text')" type="button">Текст</button>
          <button @click="addBlock('quote')" type="button">Цитата</button>
          <button @click="addBlock('warning')" type="button">Предупреждение</button>
          <button @click="addBlock('info')" type="button">Инфо</button>
          <button @click="addBlock('image')" type="button">Изображение</button>
          <button @click="addBlock('video')" type="button">Видео</button>
          <button @click="addBlock('code')" type="button">Код</button>
        </div>

        <!-- Список блоков -->
        <div v-for="(block, index) in blocks" :key="index" class="block-item">
          <div class="block-header">
            <span class="block-type-label">{{ block.type }}</span>
            <div class="block-controls">
              <button @click="moveBlock(index, 'up')" :disabled="index === 0">↑</button>
              <button @click="moveBlock(index, 'down')" :disabled="index === blocks.length - 1">↓</button>
              <button @click="removeBlock(index)" class="danger">✕</button>
            </div>
          </div>

          <!-- Контент блока -->
          <textarea
            v-if="['text', 'heading', 'quote', 'warning', 'info', 'code'].includes(block.type)"
            v-model="block.content"
            :placeholder="`Введите ${block.type === 'code' ? 'код' : 'текст'}`"
            rows="3"
          ></textarea>

          <!-- URL для медиа -->
          <input
            v-if="['image', 'video'].includes(block.type)"
            v-model="block.media_url"
            type="url"
            :placeholder="`URL ${block.type === 'image' ? 'изображения' : 'видео'}`"
          />
        </div>
      </div>

      <!-- Кнопки действий -->
      <div class="actions">
        <button @click="saveLesson" class="btn-primary">
          Сохранить урок
        </button>
        <button @click="mode = 'list'" class="btn-secondary">
          Отмена
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lesson-editor {
  padding: 16px;
}

.field {
  margin-bottom: 16px;
}

.lessons {
  margin-top: 20px;
}

.lesson-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background: var(--tg-theme-section-bg-color);
  border-radius: 6px;
  margin-bottom: 8px;
}

.content-blocks {
  margin-top: 24px;
}

.block-types {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.block-types button {
  padding: 6px 12px;
  background: var(--tg-theme-button-color);
  border: none;
  border-radius: 4px;
  color: white;
  cursor: pointer;
  font-size: 13px;
}

.block-item {
  background: #1e2636;
  padding: 12px;
  border-radius: 6px;
  margin-bottom: 12px;
}

.block-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.block-type-label {
  font-weight: 600;
  color: #60a5fa;
  text-transform: uppercase;
  font-size: 12px;
}

.block-controls {
  display: flex;
  gap: 4px;
}

.block-controls button {
  padding: 4px 8px;
  background: #374151;
  border: none;
  border-radius: 4px;
  color: white;
  cursor: pointer;
}

.block-controls button:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.block-controls button.danger {
  background: #dc2626;
}

.actions {
  margin-top: 24px;
  display: flex;
  gap: 12px;
}
.btn-primary {
  background: var(--tg-theme-button-color);
  color: var(--tg-theme-button-text-color);
  border: none;
  padding: 0.5rem;
  border-radius: 0.5rem;
}
</style>
