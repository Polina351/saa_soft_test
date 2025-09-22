<script setup lang="ts">
import { computed } from 'vue'
import Dropdown from 'primevue/dropdown'

const props = defineProps<{
  modelValue: string
  error?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'blur'): void
}>()

const typeOptions = [
  { label: 'Локальная', value: 'LOCAL' },
  { label: 'LDAP', value: 'LDAP' }
]

const selectedType = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const updateType = (value: string) => {
  selectedType.value = value
}
</script>

<template>
  <div class="account-type">
    <label class="field-label">Тип записи</label>
    <Dropdown
      :modelValue="modelValue"
      @update:modelValue="updateType"
      @blur="$emit('blur')"
      :options="typeOptions"
      optionLabel="label"
      optionValue="value"
      placeholder="Выберите тип записи"
      :class="{ 'p-invalid': error }"
    />
    <small v-if="error" class="p-error">{{ error }}</small>
  </div>
</template>

<style scoped>
.account-type {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.field-label {
  font-weight: 500;
  color: #333;
}

</style>
