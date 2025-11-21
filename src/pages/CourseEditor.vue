<!-- pages/CourseEditor.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import CourseForm from '@/components/CourseForm.vue'
import CourseSelector from '@/components/CourseSelector.vue'
import LessonEditor from '@/components/LessonEditor.vue'

type Tab = 'list' | 'create' | 'edit' | 'lessons'

const activeTab = ref<Tab>('list')
const selectedCourseId = ref<number | null>(null)

function handleCourseSelected(courseId: number) {
  selectedCourseId.value = courseId
  activeTab.value = 'edit'
}

function handleCourseCreated() {
  activeTab.value = 'list'
}
</script>

<template>
  <div class="course-editor">
    <nav class="tabs">
      <button
        :class="{ active: activeTab === 'list' }"
        @click="activeTab = 'list'"
      >
        Список курсов
      </button>
      <button
        :class="{ active: activeTab === 'create' }"
        @click="activeTab = 'create'"
      >
        Создать курс
      </button>
      <button
        :class="{ active: activeTab === 'lessons' }"
        @click="activeTab = 'lessons'"
      >
        Уроки
      </button>
    </nav>

    <div class="tab-content">
      <!-- Список курсов с выбором -->
      <CourseSelector
        v-if="activeTab === 'list'"
        @select="handleCourseSelected"
      />

      <!-- Создание -->
      <CourseForm
        v-if="activeTab === 'create'"
        mode="create"
        @success="handleCourseCreated"
        @cancel="activeTab = 'list'"
      />

      <!-- Редактирование -->
      <CourseForm
        v-if="activeTab === 'edit' && selectedCourseId"
        mode="edit"
        :course-id="selectedCourseId"
        @success="activeTab = 'list'"
        @cancel="activeTab = 'list'"
      />

      <!-- Уроки -->
      <LessonEditor
        v-if="activeTab === 'lessons'"
      />
    </div>
  </div>
</template>
<style scoped>
.course-editor {
  min-height: 100vh;
  background-color: var(--tg-theme-bg-color, #ffffff);
  color: var(--tg-theme-text-color, #000000);
}

.tabs {
  display: flex;
  background-color: var(--tg-theme-secondary-bg-color, #f4f4f5);
  border-bottom: 1px solid var(--tg-theme-section-separator-color, rgba(0, 0, 0, 0.1));
  position: sticky;
  top: 0;
  z-index: 10;
  padding: 0;
  gap: 0;
}

.tabs button {
  flex: 1;
  padding: 14px 16px;
  background: transparent;
  border: none;
  color: var(--tg-theme-hint-color, #999999);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  outline: none;
  -webkit-tap-highlight-color: transparent;
}

.tabs button:active {
  background-color: var(--tg-theme-section-bg-color, rgba(0, 0, 0, 0.05));
}

.tabs button.active {
  color: var(--tg-theme-link-color, #2481cc);
  font-weight: 600;
}

.tabs button.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background-color: var(--tg-theme-link-color, #2481cc);
}

.tab-content {
  padding: 16px;
  background-color: var(--tg-theme-bg-color, #ffffff);
}

/* Адаптивность для маленьких экранов */
@media (max-width: 400px) {
  .tabs button {
    padding: 12px 8px;
    font-size: 13px;
  }

  .tab-content {
    padding: 12px;
  }
}

/* Темная тема */
@media (prefers-color-scheme: dark) {
  .tabs {
    border-bottom-color: var(--tg-theme-section-separator-color, rgba(255, 255, 255, 0.1));
  }
}
</style>

