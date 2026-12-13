<script setup>
import { onMounted, ref } from 'vue';
import axios from 'axios';

const posts = ref([]);
const status = ref('Загрузка публикаций...');

onMounted(async () => {
  try {
    const { data } = await axios.get('https://jsonplaceholder.typicode.com/posts?_limit=5');
    posts.value = data;
    status.value = '';
  } catch {
    status.value = 'Не удалось загрузить публикации';
  }
});
</script>

<template>
  <section class="micro-card vue-card" aria-labelledby="vue-title">
    <p class="micro-label">Микрофронтенд Vue</p>
    <h2 id="vue-title">Публикации Vue</h2>
    <p v-if="status">{{ status }}</p>
    <ul><li v-for="post in posts" :key="post.id">{{ post.title }}</li></ul>
  </section>
</template>
