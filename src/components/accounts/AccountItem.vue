<script setup lang="ts">
import { computed } from 'vue'
import { useAccountStore } from '@/stores/accountsStore.ts'
import { type Account, AccountType } from '@/types/accounts.ts'
import Card from 'primevue/card'
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import AccountsLabels from '@/components/accounts/AccountsLabels.vue'
import AccountTypeSelect from '@/components/accounts/AccountTypeSelect.vue'
import AccountLogin from '@/components/accounts/AccountLogin.vue'
import AccountPassword from '@/components/accounts/AccountPassword.vue'

interface Props {
  account: Account
  index: number
}

const props = defineProps<Props>()
const accountsStore = useAccountStore()

const showPasswordField = computed(() => {
  return props.account.type === AccountType.LOCAL
})

const loginError = computed(() => {
  return !isLoginValid.value && props.account.isDirty ? 'Логин обязателен для заполнения' : undefined
})

const passwordError = computed(() => {
  return !isPasswordValid.value && props.account.isDirty ? 'Пароль обязателен для локальных записей' : undefined
})

const isLoginValid = computed(() => {
  return props.account.login.trim().length > 0 && props.account.login.length <= 100
})

const isPasswordValid = computed(() => {
  if (props.account.type === AccountType.LDAP) return true
  return props.account.password !== null &&
    props.account.password.length > 0 &&
    props.account.password.length <= 100
})

const validationStatus = computed(() => {
  return props.account.isValid ? 'Валидна' : 'Невалидна'
})

const handleTypeChange = (type: AccountType) => {
  const updates = {
    type,
    password: type === AccountType.LDAP ? null : ''
  }
  accountsStore.updateAccount(props.account.id, updates)
  validateAccount()
}

const validateAccount = () => {
  accountsStore.validateAccount(props.account.id)
}

const removeAccount = () => {
  accountsStore.removeAccount(props.account.id)
}
</script>

<template>
  <Card class="account-item">
    <template #title>
      <div class="account-header">
        <span class="account-title">
          <i class="pi pi-user"></i>
          Учетная запись #{{ index + 1 }}
        </span>
        <Button
          icon="pi pi-trash"
          label="Удалить"
          severity="danger"
          @click="removeAccount"
          outlined
        />
      </div>
    </template>

    <template #content>
      <div class="account-content">
        <AccountsLabels
          v-model="account.labels"
          @blur="validateAccount"
          class="field-row"
        />

        <AccountTypeSelect
          v-model="account.type"
          @update:modelValue="handleTypeChange"
          @blur="validateAccount"
          class="field-row"
        />

        <AccountLogin
          v-model="account.login"
          @blur="validateAccount"
          :error="loginError"
          class="field-row"
        />

        <AccountPassword
          v-if="showPasswordField"
          v-model="account.password"
          @blur="validateAccount"
          :error="passwordError"
          :required="account.type === 'LOCAL'"
          class="field-row"
        />
      </div>
    </template>

    <template #footer>
      <div class="account-footer">
        <Tag
          :value="validationStatus"
          :severity="account.isValid ? 'success' : 'danger'"
          :icon="account.isValid ? 'pi pi-check' : 'pi pi-exclamation-triangle'"
        />
      </div>
    </template>
  </Card>
</template>

<style scoped>
.account-item {
  margin-bottom: 1rem;
  transition: all 0.2s ease;
  border: 2px solid transparent;
}

.account-item:hover {
  border-color: #e0e0e0;
  transform: translateY(-1px);
}

.account-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #f0f0f0;
}

.account-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  color: #333;
}

.account-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.field-row {
  width: 100%;
}

.account-footer {
  display: flex;
  justify-content: flex-end;
  padding-top: 1rem;
  border-top: 1px solid #f0f0f0;
}

@media (max-width: 768px) {
  .account-header {
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
  }

  .account-title {
    justify-content: center;
    text-align: center;
  }
}
</style>
