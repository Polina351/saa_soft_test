<script setup lang="ts">
  import { Button } from 'primevue';

  defineProps<{
    title: string
  }>()

  const emit = defineEmits<{
    (e: 'add-account'): void
  }>()

</script>

<template>
  <header class="page-header">
    <div class="header-content">
      <div class="header-left">
        <h1 class="header-title">{{ title }}</h1>
      </div>
      <div class="header-right">
        <Button
        iccon="pi pi-plus"
        label="Добавить учетную запись"
        @click="emit('add-account')"
        class="add-button"
        />
      </div>
    </div>
  </header>
</template>

<style scoped>
.page-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1.5rem 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
}

.header-content {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.header-title {
  margin: 0;
  font-size: 1.8rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.add-button {
  background: linear-gradient(45deg, #4CAF50, #45a049);
  border: none;
  border-radius: 8px;
  padding: 0.75rem 1.5rem;
  font-weight: 500;
  transition: all 0.2s ease;
}

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }

  .header-title {
    font-size: 1.5rem;
  }

  .add-button {
    width: 100%;
    max-width: 300px;
  }
}
</style>
