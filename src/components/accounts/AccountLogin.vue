<script setup lang="ts">
import { computed } from 'vue'
import InputText from 'primevue/inputtext'

const props = defineProps<{
  modelValue: string
  error?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'blur'): void
}>()

const loginValue = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const updateLogin = (value: string) => {
  loginValue.value = value
}
</script>

<template>
  <div class="account-login">
    <label class="field-label">Логин (обязательно)</label>
    <InputText
      :modelValue="modelValue"
      @update:modelValue="updateLogin"
      @blur="$emit('blur')"
      placeholder="Введите логин пользователя"
      :class="{ 'p-invalid': error }"
      maxlength="100"
      required
    />
    <small v-if="error" class="p-error">{{ error }}</small>
  </div>
</template>

<style scoped>
.account-login {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.field-label {
  font-weight: 500;
  color: #333;
}
</style>
