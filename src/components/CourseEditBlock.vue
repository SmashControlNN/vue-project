<script setup lang="ts">
import { ref, watch } from "vue";
import { useCoursesRepository } from "@/composables/useCoursesRepository";

const { getCourses, updateCourse } = useCoursesRepository();


const searchQuery = ref("");
const searchTimeout: number = null;

// Результаты поиска
const courses = ref([]);

// Текущий выбранный курс
const selectedCourse = ref(null);

// Локальная форма редактирования (CoursePayload)
const form = ref({
  title: "",
  slug: "",
  description: "",
  category_id: null,
  difficulty_level: "beginner",
  image_url: "",
  is_published: false
});

async function loadCourses() {
  const res = await getCourses({
    search: searchQuery.value,
  });

  courses.value = res.data || [];
}

function selectCourse(course) {
  selectedCourse.value = course;

  // Переносим значения в форму
  form.value = {
    title: course.title,
    slug: course.slug,
    description: course.description || "",
    category_id: course.category_id,
    difficulty_level: course.difficulty_level,
    image_url: course.image_url || "",
    is_published: course.is_published
  };
}

// Дебаунс поиска
watch(searchQuery, () => {
  clearTimeout(searchTimeout);

  if (!searchQuery.value.trim()) {
    courses.value = [];
    return;
  }

  searchTimeout = setTimeout(loadCourses, 400);
});

// Сохранение
async function saveChanges() {
  if (!selectedCourse.value) return;

  const updated = await updateCourse(selectedCourse.value.id, form.value);

  if (updated) {
    // Обновляем текущий курс
    selectedCourse.value = updated;
    alert("Курс обновлён!");
  }
}
</script>

<template>
  <div class="wrapper">

    <!-- SEARCH -->
    <h2>Редактирование курса</h2>
    <input
      type="text"
      v-model="searchQuery"
      class="search-input"
      placeholder="Поиск курса..."
    />

    <!-- SEARCH RESULTS -->
    <div class="course-list">
      <div
        v-for="course in courses"
        :key="course.id"
        @click="selectCourse(course)"
        class="course-item"
      >
        <div class="ci-title">{{ course.title }}</div>
        <div class="ci-desc">{{ course.description }}</div>
      </div>
    </div>

    <!-- EDITOR -->
    <div v-if="selectedCourse" class="editor">

      <h3>Редактирование курса</h3>

      <label class="field">
        <span>Название</span>
        <input type="text" v-model="form.title" />
      </label>

      <label class="field">
        <span>Slug</span>
        <input type="text" v-model="form.slug" />
      </label>

      <label class="field">
        <span>Описание</span>
        <textarea v-model="form.description"></textarea>
      </label>

      <label class="field">
        <span>Category ID</span>
        <input type="number" v-model.number="form.category_id" />
      </label>

      <label class="field">
        <span>Уровень сложности</span>
        <select v-model="form.difficulty_level">
          <option value="beginner">beginner</option>
          <option value="intermediate">intermediate</option>
          <option value="advanced">advanced</option>
        </select>
      </label>

      <label class="field">
        <span>Image URL</span>
        <input type="text" v-model="form.image_url" />
      </label>

      <label class="field checkbox">
        <input type="checkbox" v-model="form.is_published" />
        <span>Опубликован</span>
      </label>

      <button class="save-btn" @click="saveChanges">Сохранить изменения</button>
    </div>

  </div>
</template>

<style scoped>
.wrapper {
  padding: 16px;
  color: #fff;
  height: 100%;
}

.search-input {
  width: 100%;
  padding: 10px;
  border-radius: 6px;
  border: none;
  background: #1a1f2b;
  color: #fff;
  margin-bottom: 12px;
}

.course-list {
  margin-bottom: 20px;
}

.course-item {
  padding: 12px;
  background: var(--tg-theme-section-bg-color);
  border-radius: 6px;
  margin-bottom: 10px;
  cursor: pointer;
  transition: 0.2s;
}

.course-item:hover {
  background: #2f3c55;
}

.ci-title {
  font-size: 16px;
  font-weight: bold;
}

.ci-desc {
  font-size: 14px;
  opacity: 0.8;
}

.editor {
  padding: 14px;
  background: #1e2636;
  border-radius: 8px;
}

.field {
  display: flex;
  flex-direction: column;
  margin-bottom: 12px;
}

.field span {
  margin-bottom: 4px;
  font-size: 14px;
}

.field input,
.field select,
.field textarea {
  padding: 10px;
  border-radius: 6px;
  border: none;
  background: #10141f;
  color: #fff;
}

.field textarea {
  min-height: 80px;
}

.checkbox {
  flex-direction: row;
  align-items: center;
  gap: 8px;
}

.save-btn {
  width: 100%;
  padding: 12px;
  border-radius: 6px;
  border: none;
  background: #4a90d6;
  color: #fff;
  cursor: pointer;
  margin-top: 10px;
}
</style>
