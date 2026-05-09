<template> 
  <div>
    <h1 class="gelooo">gelooo vue</h1>

    <!-- input -->
    <input type="text" v-model="data" placeholder="ketik sesuatu">

    <!-- hasil -->
    <h1 class="geloo">{{ data }}</h1>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const data = ref("")
</script>

<style>
</style>