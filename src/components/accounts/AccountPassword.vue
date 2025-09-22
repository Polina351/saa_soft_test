<script setup lang="ts">
import { computed } from 'vue'
import Password from 'primevue/password'

const props = defineProps<{
  modelValue: string | null
  error?: string
  required?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'blur'): void
}>()

const passwordValue = computed({
  get: () => props.modelValue || '',
  set: (value) => emit('update:modelValue', value)
})

const updatePassword = (value: string) => {
  passwordValue.value = value
}
</script>

<template>
  <div class="account-password">
    <label class="field-label">
      Пароль (обязательно)
      <span v-if="!required" class="field-hint">Только для локальных записей</span>
    </label>
    <Password
      :modelValue="passwordValue"
      @update:modelValue="updatePassword"
      @blur="$emit('blur')"
      placeholder="Введите пароль"
      :feedback="false"
      toggleMask
      :class="{ 'p-invalid': error }"
      maxlength="100"
      :required="required"
    />
    <small v-if="error" class="p-error">{{ error }}</small>
  </div>
</template>

<style scoped>
.account-password {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.field-label {
  font-weight: 500;
  color: #333;
}

.field-hint {
  font-weight: normal;
  color: #666;
  font-size: 0.9em;
  margin-left: 0.5rem;
}

:deep(.p-password) {
  width: 100%;
}

:deep(.p-password-input) {
  width: 100%;
}
</style>
