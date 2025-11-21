<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();

function goHome() {
  router.push('/');
}
</script>

<template>
  <div>
    <div class="header-content">
      <div class="header-logo" @click="goHome">
        <img src="/favicon1.ico" alt="Logo" class="logo">
        <div class="logo-text">Альфи</div>
      </div>
      <nav class="nav links">
        <RouterLink to="/" class="nav-link" active-class="active">Home</RouterLink>
        <RouterLink to="/about" class="nav-link" active-class="active">About</RouterLink>
        <RouterLink to="/users" class="nav-link" active-class="active">Users</RouterLink>
        <RouterLink to="/courses" class="nav-link" active-class="active">Courses</RouterLink>
      </nav>
    </div>
  </div>
</template>

<style scoped>
.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 1rem;
}
.header-logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.5rem;
  font-weight: bold;
}

.logo {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}
.header-logo:hover {
  cursor: pointer;
}

.links {
  display: flex;
  gap: 1rem;
}
.nav-link {
  color: var(--tg-theme-link-color, #fff);
}
</style>