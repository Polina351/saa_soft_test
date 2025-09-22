<script setup lang="ts">

import AccountPage from '@/components/AccountPage.vue'

</script>

<template>
  <div id="app">
    <AccountPage />
  </div>
</template>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

#app {
  min-height: 100vh;
  background: linear-gradient(135deg, #000209 0%, #001432 100%);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #ffffff;
}

.p-component {
  font-family: inherit;
}

.p-card {
  border-radius: 12px;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  border: 1px solid #e2e8f0;
}

.p-card .p-card-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1a202c;
}

.p-card .p-card-content {
  padding: 1.5rem;
}

.p-button {
  font-weight: 500;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.p-button:not(:disabled):hover {
  transform: translateY(-1px);
}

.p-inputtext {
  border-radius: 8px;
  border: 2px solid #e2e8f0;
  transition: all 0.2s ease;
}

.p-inputtext:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.p-dropdown {
  border-radius: 8px;
  border: 2px solid #e2e8f0;
}

.p-dropdown:not(.p-disabled):hover {
  border-color: #3b82f6;
}

.p-dropdown:not(.p-disabled).p-focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.p-tag {
  border-radius: 20px;
  font-weight: 500;
}

.field-label {
  display: block;
  font-weight: 500;
  color: #374151;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
}

.field-hint {
  font-weight: normal;
  color: #6b7280;
  font-size: 0.75rem;
  margin-left: 0.5rem;
}

.p-error {
  color: #ef4444;
  font-size: 0.75rem;
  margin-top: 0.25rem;
  display: block;
}

.p-invalid .p-inputtext {
  border-color: #ef4444;
}

.p-invalid .p-dropdown {
  border-color: #ef4444;
}
</style>
