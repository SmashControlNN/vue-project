<script setup>

</script>

<template>
  <div>
    <div class="header-content">
      <div class="header-logo">AppHeader Test</div>
      <nav class="nav links">
        <RouterLink to="/" class="nav-link" active-class="active">Home</RouterLink>
        <RouterLink to="/about" class="nav-link" active-class="active">About</RouterLink>
        <RouterLink to="/users" class="nav-link" active-class="active">Users</RouterLink>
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
.links {
  display: flex;
  gap: 1rem;
}
</style>