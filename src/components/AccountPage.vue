<script setup lang="ts">
import PageHeader from '@/components/PageHeader.vue'
import { useAccountStore } from '@/stores/accountsStore.ts'
import { computed } from 'vue'
import AccountItem from '@/components/accounts/AccountItem.vue'
import EmptyState from '@/components/EmptyState.vue'

const accountsStore = useAccountStore();

const accounts = computed(() => {
  return accountsStore.accounts;
  }
)

const addAccount = () => {
  accountsStore.addEmptyAccount();
}

</script>

<template>
  <div class="account-page">
    <PageHeader
      title="Учетные записи"
      @add-account="addAccount"
    />

    <div class="accounts-content">
      <div class="accounts-list">
        <AccountItem
          v-for="(account, index) in accounts"
          :key="account.id"
          :account="account"
          :index="index"
        />

        <EmptyState
          v-if="accounts.length === 0"
          @create-account="addAccount"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.account-page {
  width: 100%;
  min-height: 100vh;
  padding: 0;
}

.accounts-content {
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
}

.accounts-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
</style>
