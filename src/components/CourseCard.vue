<script setup lang="ts">
import { NotebookText } from 'lucide-vue-next'
import { useRouter } from 'vue-router'

interface Course {
  id: number;
  title: string;
  description: string;
  // Add other course properties as needed
}

const props = defineProps<{
  course: Course;
}>()

const router = useRouter()

const startCourse = () => {
  router.push({
    name: 'CourseDetail',
    params: { courseId: props.course.id }
  })
}
</script>

<template>
  <div class="course-card">
    <div class="card-sider">
      <NotebookText />
    </div>
    <div class="card-content">
      <div class="course-title">{{ course.title }}</div>
      <div class="course-description">{{ course.description }}</div>
      <div class="card-nav">
        <div class="course-start-button" @click="startCourse">
          <div class="button-title">Начать</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.course-card {
  background: var(--tg-theme-secondary-bg-color, #2c3e50);
  color: var(--tg-theme-text-color, #fff);
  border: 1px solid var(--tg-theme-link-color, #6ba4dd);
  display: flex;
  flex-direction: row;
  width: 100%;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 12px 14px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.course-card:hover {
  transform: translateY(-5px);
}

.card-sider {
  background: var(--tg-theme-button-color, #4a90d6);
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 50px;
}

.card-content {
  padding: 0.5rem;
  text-align: start;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  height: 100%;
}

.course-title {
  font-size: 1rem;
  font-weight: bold;
}

.course-description {
  font-size: 0.8rem;
}
.card-nav {
  padding-top: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.course-start-button {
  background: var(--tg-theme-button-color, #4a90d6);
  color: var(--tg-theme-text-color, #fff);
  border-radius: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
  padding: 0.2rem 0.7rem;
  margin-top: auto;
}

.course-start-button:hover {
  opacity: 0.9;
  background: var(--tg-theme-button-text-color, #357abd);
  color: var(--tg-theme-button-color, #4a90d6);
}

.course-start-button:active {
  transform: scale(0.98);
}
</style>
