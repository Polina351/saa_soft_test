<script setup lang="ts">
import { computed } from 'vue'
import { useAccountStore } from '@/stores/accountsStore.ts'
import InputText from 'primevue/inputtext'

const props = defineProps<{
  modelValue: Array<{ text: string }>
  error?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: Array<{ text: string }>): void
  (e: 'blur'): void
}>()

const accountsStore = useAccountStore()

const labelsString = computed({
  get: () => accountsStore.stringifyLabels(props.modelValue),
  set: (value) => {
    const labels = accountsStore.parseLabels(value)
    emit('update:modelValue', labels)
  }
})

const updateLabels = (value: string) => {
  labelsString.value = value
}
</script>

<template>
  <div class="account-labels">
    <label class="field-label">
      Метка (необязательно)
      <span class="field-hint">Максимум 50 символов, разделитель ";"</span>
    </label>
    <InputText
      :modelValue="labelsString"
      @update:modelValue="updateLabels"
      @blur="$emit('blur')"
      placeholder="например: work; personal; important"
      :class="{ 'p-invalid': error }"
      maxlength="50"
    />
    <small v-if="error" class="p-error">{{ error }}</small>
  </div>
</template>

<style scoped>
.account-labels {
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
</style>
