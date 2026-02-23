<template>
  <component :is="layout">
    <router-view />
  </component>
  <ToastNotification />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import AuthLayout from './layouts/AuthLayout.vue'
import MainLayout from './layouts/MainLayout.vue'
import AdminLayout from './layouts/AdminLayout.vue'
import ToastNotification from './components/ToastNotification.vue'

const route = useRoute()

const layout = computed(() => {
  if (route.meta.layout === 'auth') {
    return AuthLayout
  }
  if (route.meta.layout === 'admin') {
    return AdminLayout
  }
  return MainLayout
})
</script>
