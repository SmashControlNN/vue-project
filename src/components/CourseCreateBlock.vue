<script setup lang="ts">
import { ref } from "vue";
import { useCoursesRepository } from "@/composables/useCoursesRepository";

const { createCourse } = useCoursesRepository();

const authorId = 1; // TODO: подставить текущего автора (из профиля Supabase)

// Форма CoursePayload
const form = ref({
  title: "",
  slug: "",
  description: "",
  category_id: null,
  difficulty_level: "beginner",
  image_url: "",
  is_published: false
});

// Состояние
const createdCourse = ref(null);

function resetForm() {
  form.value = {
    title: "",
    slug: "",
    description: "",
    category_id: null,
    difficulty_level: "beginner",
    image_url: "",
    is_published: false
  };
}

async function createNewCourse() {
  if (!form.value.title.trim()) return alert("Название обязательно");
  if (!form.value.slug.trim()) return alert("Slug обязателен");

  const result = await createCourse(form.value, authorId);

  if (result) {
    createdCourse.value = result;
    alert("Курс успешно создан!");
    resetForm();
  }
}
</script>

<template>
  <div class="wrapper">

    <h2>Создание нового курса</h2>

    <div class="editor">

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
        <span>Опубликовать</span>
      </label>

      <button class="save-btn" @click="createNewCourse">
        Создать курс
      </button>
    </div>

    <div v-if="createdCourse" class="created-info">
      <h3>Курс создан:</h3>
      <pre>{{ createdCourse }}</pre>
    </div>

  </div>
</template>

<style scoped>
.wrapper {
  padding: 16px;
  color: #fff;
  height: 100%;
}

.editor {
  padding: 14px;
  background: #1e2636;
  border-radius: 8px;
  margin-top: 10px;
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

.created-info {
  margin-top: 20px;
  padding: 14px;
  background: #243045;
  border-radius: 8px;
}
</style>
