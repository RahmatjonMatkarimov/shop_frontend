<template>
  <div class="min-h-screen bg-(--bg-main) flex font-inter transition-colors duration-300 overflow-hidden">
    <!-- Admin Sidebar -->
    <aside
      class="w-64 bg-(--bg-surface) text-(--text-main) hidden md:flex flex-col border-r border-(--border-main) transition-all overflow-hidden shadow-none">
      <div class="px-8 py-10 flex items-center space-x-3">
        <div
          class="w-10 h-10 bg-(--accent-main) rounded-xl flex items-center justify-center shadow-lg shadow-(--accent-main)/20">
          <BuildingStorefrontIcon class="w-6 h-6 text-(--accent-contrast)" />
        </div>
        <div class="flex flex-col">
          <span class="font-bold text-lg tracking-tight transition-colors">Admin<span
              class="text-(--accent-main)">Pro</span></span>
          <span class="text-[9px] font-bold text-(--text-muted) uppercase tracking-widest mt-1">System Control</span>
        </div>
      </div>

      <nav class="flex-1 mt-2 px-4 space-y-1.5 overflow-y-auto">
        <router-link to="/admin/shops"
          class="group flex items-center px-4 py-3 rounded-xl transition-all hover:bg-(--bg-main) text-(--text-muted)"
          active-class="bg-(--bg-main) !text-(--accent-main) font-semibold shadow-sm border border-(--border-main)">
          <BuildingStorefrontIcon class="w-5 h-5 mr-3 transition-colors group-hover:text-(--accent-main)" />
          <span class="text-sm tracking-tight">Do'konlar boshqaruvi</span>
        </router-link>

        <div class="pt-8 pb-3 px-6 text-[10px] font-bold text-(--text-muted) uppercase tracking-[0.2em] opacity-50">
          Tizim
        </div>

        <button @click="handleLogout"
          class="w-full flex items-center px-4 py-3 text-(--text-muted) rounded-xl hover:bg-rose-500/10 hover:text-rose-500 transition-all font-medium">
          <ArrowRightOnRectangleIcon class="w-5 h-5 mr-3" />
          <span class="text-sm tracking-tight">Chiqish</span>
        </button>
      </nav>

      <div class="p-6 border-t border-(--border-main)">
        <div class="bg-(--bg-main) rounded-2xl p-3 border border-(--border-main) flex items-center gap-3">
          <div
            class="w-9 h-9 rounded-xl bg-(--accent-main)/10 text-(--accent-main) border border-(--accent-main)/20 flex items-center justify-center font-bold text-xs">
            {{ adminName.charAt(0) }}
          </div>
          <div class="flex flex-col overflow-hidden">
            <span class="text-[11px] font-bold truncate">{{ adminName }}</span>
            <span
              class="text-[9px] text-(--text-muted) font-bold uppercase tracking-widest leading-none">Administrator</span>
          </div>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col min-w-0">
      <header
        class="bg-(--bg-main)/80 backdrop-blur-md sticky top-0 z-40 h-20 flex justify-between items-center px-8 border-b border-(--border-main)">
        <div class="flex flex-col">
          <h1 class="text-lg font-bold tracking-tight text-(--text-main)">Boshqaruv Paneli</h1>
          <div class="flex items-center space-x-2">
            <span class="text-[10px] text-(--text-muted) uppercase tracking-widest">AdminPro</span>
            <span class="text-[10px] text-(--border-main)">/</span>
            <span class="text-[10px] text-(--accent-main) font-bold uppercase tracking-widest">System</span>
          </div>
        </div>

        <div class="flex items-center gap-4">
          <div class="hidden sm:flex flex-col items-end">
            <span class="text-xs font-bold">{{ adminName }}</span>
            <div class="flex items-center gap-1.5 mt-0.5">
              <div class="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
              <span class="text-[9px] font-bold text-emerald-600 uppercase tracking-widest">Online</span>
            </div>
          </div>
        </div>
      </header>

      <main class="flex-1 p-8 overflow-auto">
        <transition name="fade-slide" mode="out-in" appear>
          <div :key="$route.path">
            <slot />
          </div>
        </transition>
      </main>
    </div>
  </div>
</template>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import {
  BuildingStorefrontIcon,
  ArrowRightOnRectangleIcon
} from '@heroicons/vue/24/outline'

const router = useRouter()
const authStore = useAuthStore()

const adminName = computed(() => authStore.user?.name || 'Administrator')

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>
