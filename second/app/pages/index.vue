<script setup>
</script>

<template>
  <div class="main">
    <h1>Second app</h1>
    <a href="/">
      Go to first page
    </a>
    <NuxtLink to="/page">To page</NuxtLink>
  </div>
</template>

<style scoped>
.main {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
