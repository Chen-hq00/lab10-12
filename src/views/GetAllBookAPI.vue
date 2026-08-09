<template>
  <div class="container py-4">
    <h1>All Books API</h1>
    <pre v-if="apiData">{{ JSON.stringify(apiData, null, 2) }}</pre>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import authorsData from '@/assets/json/authors.json'

const apiData = ref(null)

onMounted(() => {
  const allBooks = []
  authorsData.forEach(author => {
    author.famousWorks.forEach(work => {
      allBooks.push({
        title: work.title,
        year: work.year,
        author: author.name
      })
    })
  })

  apiData.value = {
    success: true,
    count: allBooks.length,
    data: allBooks
  }
})
</script>
