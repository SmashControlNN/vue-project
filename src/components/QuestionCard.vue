<script setup>
import { ref } from 'vue'

const selectedAnswer = ref(null);

const questionMock = {
  id: 101,
  test_id: 10,
  question_text: "Какой язык программирования используется для разработки веб-приложений?",
  question_image: "",
  question_type: "single_choice",
  options: {
    correct_answer: 2,
    choices: [
      {id: 1, text: "Python Какой язык программирования используется для разработки веб-приложений? Какой язык программирования используется для разработки веб-приложений?"},
      {id: 2, text: "JavaScript"},
      {id: 3, text: "C++"},
      {id: 4, text: "Java"}
    ]
  },
  explanation: "JavaScript является главным языком для разработки веб-клиентских приложений.",
  order_index: 1
}

const selectAnswer = (answerId) => {
  selectedAnswer.value = answerId;
}

const answerClass = (optionId) => {
  if (selectedAnswer.value === null) {
    return '';
  }
  if (optionId === selectedAnswer.value && optionId === questionMock.options.correct_answer) {
    // Выбран правильный ответ
    return 'correct-selected';
  } else if (optionId === selectedAnswer.value && optionId !== questionMock.options.correct_answer) {
    // Выбран неправильный ответ
    return 'wrong-selected';
  } else if (optionId === questionMock.options.correct_answer) {
    // Правильный ответ (подсвечивается после выбора)
    return 'correct';
  }
  return '';
}
</script>

<template>
  <div class="q-card-wrapper">
    <div class="q-header">
      <div class="q-text-type">
        <div class="q-order">
          {{ questionMock.order_index }}.
        </div>
        <div class="q-text">
          {{ questionMock.question_text }}
        </div>
      </div>
      <div class="q-img-type">

      </div>
    </div>
    <div class="q-answers">
      <div v-for="option in questionMock.options.choices"
           :key="option.id"
           class="q-answer-item"
           :class="answerClass(option.id)"
           @click="selectAnswer(option.id)"
      >
        <div class="mark-wrapp">
          <div class="q-answer-mark">
            {{ option.id }}
          </div>
        </div>
        <div class="q-answer-text">
          {{ option.text }}
        </div>
      </div>
    </div>
    <div class="q-explanation" v-if="selectedAnswer !== null">
      {{ questionMock.explanation }}
    </div>
  </div>
</template>

<style scoped>
.q-card-wrapper {
  color: var(--tg-theme-text-color);
  background: var(--tg-theme-secondary-bg-color);
  padding: 1rem;
  border-radius: 1rem;
}

.q-text-type {
  background: var(--tg-theme-bg-color);
  padding: 0.5rem;
  border-radius: 1rem;
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.q-order {
  font-weight: bold;
}

.q-answers {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.q-answer-item {
  display: flex;
  flex-direction: row;
  gap: 0.5rem;
  background: var(--tg-theme-bg-color);
  border: 1px solid var(--tg-theme-text-color);
  border-radius: 2rem;
  padding: 0.5rem;
  transition: background-color 0.3s ease;
}
.q-answer-item:hover {
  cursor: pointer;
  background: var(--tg-theme-secondary-bg-color);
}
.mark-wrapp{
  display: flex;
  justify-content: center;
  align-items: center;
}
.q-answer-mark {
  color: var(--tg-theme-secondary-bg-color);
  background: var(--tg-theme-text-color);
  min-width: 1.5rem;
  min-height: 1.5rem;
  max-height: 1.5rem;
  border-radius: 2rem;
  font-weight: bold;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Цвета при выборе и правильном ответе */
.correct-selected {
  background-color: #d4edda; /* светло-зеленый */
  border-color: #28a745; /* зеленый */
  color: #155724;
}

.wrong-selected {
  background-color: #f8d7da; /* светло-красный */
  border-color: #dc3545; /* красный */
  color: #721c24;
}

.correct {
  background-color: #c3e6cb; /* еще светлее зеленый */
  border-color: #28a745;
  color: #155724;
}

.q-explanation {
  margin-top: 1rem;
  border-radius: 1rem;
  padding: 0.5rem;
  background: var(--tg-theme-header-bg-color);
}
</style>
