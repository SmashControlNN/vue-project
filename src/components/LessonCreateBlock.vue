<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useLessonsRepository, LessonCreatePayload, LessonBlockPayload, LessonBlockType } from '@/composables/useLessonsRepository' // Путь к созданному выше composable

const { createLessonWithBlocks, loading, error } = useLessonsRepository()

// Список разрешенных типов блоков, взятых из схемы DB [4]
const availableBlockTypes: LessonBlockType[] = ['text', 'heading', 'quote', 'warning', 'info', 'image', 'video', 'code']

// ------------------------------------
// Состояние урока
// ------------------------------------

const lessonPayload = reactive<LessonCreatePayload>({
    // Предполагается, что 1 - это ID существующего курса. В реальном приложении это должно быть динамическим.
    course_id: 1,
    title: '',
    order_index: 0,
    description: '',
    has_test: false,
})

const blockPayloads = ref<LessonBlockPayload[]>([
    // Начальный блок
    { type: 'heading', content: 'Введите заголовок урока', order_index: 0 },
    { type: 'text', content: 'Введите текст первого параграфа', order_index: 1 },
])

const successMessage = ref<string | null>(null)

// ------------------------------------
// Методы управления блоками
// ------------------------------------

/**
 * Определяет, требуется ли для данного типа блока поле 'content' (текст).
 */
const requiresContent = (type: LessonBlockType) => {
    return ['text', 'heading', 'quote', 'warning', 'info', 'code'].includes(type) // Основано на типах из схемы [4]
}

/**
 * Определяет, требуется ли для данного типа блока поле 'media_url'.
 */
const requiresMedia = (type: LessonBlockType) => {
    return ['image', 'video'].includes(type) // Основано на типах из схемы [4]
}

/**
 * Сбрасывает контент или медиа_url при смене типа блока.
 */
const resetBlockContent = (block: LessonBlockPayload) => {
    if (requiresContent(block.type)) {
        block.media_url = null
    } else if (requiresMedia(block.type)) {
        block.content = null
    } else {
        block.content = null
        block.media_url = null
    }
}


/**
 * Добавляет новый блок в список с автоматическим порядковым номером.
 */
const addBlock = (type: LessonBlockType) => {
    const newIndex = blockPayloads.value.length;
    blockPayloads.value.push({
        type: type,
        content: null,
        media_url: null,
        order_index: newIndex
    });
}

/**
 * Удаляет блок по индексу и пересчитывает порядковые номера.
 */
const removeBlock = (index: number) => {
    blockPayloads.value.splice(index, 1);
    // Обновление order_index
    blockPayloads.value.forEach((block, i) => block.order_index = i);
}

// ------------------------------------
// Сохранение
// ------------------------------------

const saveLesson = async () => {
    successMessage.value = null

    // Проверка, что ID курса установлен
    if (!lessonPayload.course_id) {
        error.value = "Необходимо указать ID курса."
        return
    }

    // Убедимся, что блоки отсортированы и имеют правильный order_index
    blockPayloads.value.sort((a, b) => a.order_index - b.order_index);

    // Фильтруем блоки, удаляя пустые поля content/media_url, не соответствующие типу
    const validatedBlocks = blockPayloads.value.map(block => {
        const finalBlock = { ...block };
        if (!requiresContent(block.type)) {
            finalBlock.content = null;
        }
        if (!requiresMedia(block.type)) {
            finalBlock.media_url = null;
        }
        return finalBlock;
    });

    const result = await createLessonWithBlocks(lessonPayload, validatedBlocks);

    if (result) {
        successMessage.value = `Урок "${result.title}" успешно создан с ID: ${result.id}`
        // Очистка формы или перенаправление...
        // lessonPayload.title = '';
        // blockPayloads.value = [];
    }
}
</script>
<template>
  <div class="lesson-creator">
    <h2>Создание нового урока</h2>

    <form @submit.prevent="saveLesson">
        <!-- 1. Метаданные урока -->
        <fieldset>
            <legend>Детали урока</legend>

            <!-- ID курса должен быть получен извне (например, из роута или пропсов) -->
            <label>ID Курса: <input type="number" v-model.number="lessonPayload.course_id" required /></label>

            <label>Название: <input type="text" v-model="lessonPayload.title" required /></label>

            <label>Порядок (Order Index): <input type="number" v-model.number="lessonPayload.order_index" required /></label>

            <label>Описание: <textarea v-model="lessonPayload.description"></textarea></label>

            <label>
                <input type="checkbox" v-model="lessonPayload.has_test" /> Имеет тест после урока
            </label>
        </fieldset>

        <!-- 2. Динамические блоки контента -->
        <fieldset class="lesson-blocks-section">
            <legend>Блоки контента (Lesson Blocks)</legend>

            <div v-for="(block, index) in blockPayloads" :key="index" class="block-editor">

                <h4>Блок #{{ index + 1 }} ({{ block.type }})</h4>

                  <label>Тип блока:
                      <select v-model="block.type" @change="resetBlockContent(block)">
                          <option v-for="type in availableBlockTypes" :key="type" :value="type">{{ type }}</option>
                      </select>
                  </label>

                  <!-- Поле контента (для текстовых блоков) -->
                  <label v-if="requiresContent(block.type)">
                      Содержимое ({{ block.type }})
                      <textarea v-model="block.content" required></textarea>
                  </label>

                  <!-- Поле URL (для медиа блоков) -->
                  <label v-else-if="requiresMedia(block.type)">
                      URL Медиа ({{ block.type }})
                      <input type="url" v-model="block.media_url" required />
                  </label>

                  <button type="button" @click="removeBlock(index)">Удалить блок</button>

                  <hr>
              </div>

              <div class="actions">
                  <!-- Добавление нового блока (выбираем тип по умолчанию 'text') -->
                  <button type="button" @click="addBlock('text')">Добавить текстовый блок</button>
                  <button type="button" @click="addBlock('heading')">Добавить заголовок</button>
                  <button type="button" @click="addBlock('image')">Добавить изображение</button>
                  <button type="button" @click="addBlock('code')">Добавить код</button>
              </div>
          </fieldset>

          <button type="submit" :disabled="loading">
              {{ loading ? 'Сохранение...' : 'Создать урок и блоки' }}
          </button>
      </form>

      <p v-if="error" class="error-message">Ошибка: {{ error }}</p>
      <p v-if="successMessage" class="success-message">{{ successMessage }}</p>
  </div>
</template>
