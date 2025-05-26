<template>
  <div class="flex items-center justify-center min-h-[200px]">
    <div class="flex flex-col items-center space-y-4">
      <div class="relative">
        <div class="w-12 h-12 border-4 border-muted rounded-full animate-spin border-t-primary"></div>
        <div class="absolute inset-0 w-12 h-12 border-4 border-transparent rounded-full animate-ping border-t-primary/20"></div>
      </div>
      <p class="text-sm text-muted-foreground animate-pulse">
        {{ message }}
      </p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  message: {
    type: String,
    default: 'Carregando...'
  }
})
</script> 