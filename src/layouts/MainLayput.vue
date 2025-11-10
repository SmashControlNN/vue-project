<script setup>
import { useRoute } from 'vue-router';
import AppHeader from "@/components/AppHeader.vue";
const $route = useRoute();
</script>

<template>
  <div class="app-container">
    <header class="header">
      <div class="container">
        <AppHeader />
      </div>
    </header>

    <main class="main-content">
      <div class="container main-inner">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" :key="$route.path" />
          </transition>
        </router-view>
      </div>
    </main>

    <footer class="footer">
      <div class="container">
        <p>&copy; 2025 My Vue App. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* Общая структура */
.app-container {
  display: flex;
  flex-direction: column;
  height: 100vh; /* фиксируем высоту всего приложения */
  overflow: hidden; /* чтобы скролл был только внутри main */
}

/* Центрирующий контейнер */
.container {
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
}

/* Хедер */
.header {
  flex-shrink: 0;
  background-color: #2c3e50;
  color: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 1rem 0;
  z-index: 10;
}

/* Основной контент */
.main-content {
  flex: 1;
  overflow-y: auto;
  scrollbar-width: thin; /* для Firefox */
  scrollbar-color: #888 transparent;
  background: #2c3e50; /* легкий фон */
}

/* Стили для узкого скролла в Chrome/Safari */
.main-content::-webkit-scrollbar {
  width: 3px;
}
.main-content::-webkit-scrollbar-thumb {
  background: #72f669;
  border-radius: 4px;
}
.main-content::-webkit-scrollbar-thumb:hover {
  background: #777;
}

/* Центрирование контента по высоте */
.main-inner {
  min-height: 100%;
  display: flex;
  flex-direction: column;
}

/* Футер */
.footer {
  flex-shrink: 0;
  background-color: #2c3e50;
  color: #fff;
  text-align: center;
  padding: 1rem 0;
  z-index: 10;
}

/* Адаптивность */
@media (max-width: 768px) {
  .container {

  }

  .main-inner {
  }
}
</style>
