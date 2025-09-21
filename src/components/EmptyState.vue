<script setup lang="ts">
import Card from 'primevue/card'
import Button from 'primevue/button'

const emit = defineEmits<{
  (e: 'create-account'): void
}>()
</script>

<template>
  <Card class="empty-state">
    <template #content>
      <div class="empty-content">
        <div class="empty-icon">
          <i class="pi pi-file"></i>
        </div>
        <h3 class="empty-title">Нет учетных записей</h3>
        <p class="empty-description">
          Нажмите кнопку "Добавить учетную запись" чтобы создать первую запись
        </p>
        <Button
          icon="pi pi-plus"
          label="Создать первую запись"
          @click="emit('create-account')"
          class="create-button"
        />
      </div>
    </template>
  </Card>
</template>

<style scoped>
.empty-state {
  text-align: center;
  border: 2px dashed #ddd;
  background: #fafafa;
}

.empty-content {
  padding: 3rem 2rem;
}

.empty-icon {
  font-size: 4rem;
  color: #667eea;
  margin-bottom: 1.5rem;
}

.empty-icon .pi {
  font-size: 4rem;
}

.empty-title {
  margin: 0 0 1rem 0;
  color: #333;
  font-size: 1.5rem;
  font-weight: 600;
}

.empty-description {
  margin: 0 0 2rem 0;
  color: #666;
  font-size: 1rem;
  line-height: 1.5;
}

.create-button {
  background: linear-gradient(45deg, #667eea, #764ba2);
  border: none;
  border-radius: 8px;
  padding: 0.75rem 2rem;
  font-weight: 500;
  transition: all 0.2s ease;
}

.create-button:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}
</style>
