<script setup>
// Main app component that serves as the entry point for the application
</script>

<template>
  <router-view />
</template>

<style>
/* Global styles */
:root {
  --primary-color: #42b983;
  --text-color: #2c3e50;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: var(--text-color);
  line-height: 1.6;
}

a {
  color: var(--primary-color);
  text-decoration: none;
}

.router-link-active {
  font-weight: bold;
}
</style>
