<template>
  <div class="min-h-screen max-h-screen bg-(--bg-main) flex font-inter transition-colors duration-300 overflow-hidden">
    <!-- Sidebar -->
    <aside
      class="w-64 bg-(--bg-surface) text-(--text-main) hidden md:flex flex-col border-r border-(--border-main) transition-all overflow-hidden">
      <div class="px-8 py-10 flex items-center space-x-3">
        <div
          class="w-10 h-10 bg-(--accent-main) rounded-xl flex items-center justify-center shadow-lg shadow-(--accent-main)/20">
          <ShoppingCartIcon class="w-6 h-6 text-(--accent-contrast)" />
        </div>
        <div class="flex flex-col">
          <span class="font-bold text-xl tracking-tight transition-colors">Savdo<span
              class="text-(--accent-main)">Pro</span></span>
          <span class="text-[9px] font-bold text-(--text-muted) uppercase tracking-widest leading-none">Smart
            Business</span>
        </div>
      </div>

      <nav class="mt-2 px-4 space-y-1.5">
        <router-link v-for="item in navItems" :key="item.path" :to="item.path"
          class="group flex items-center px-4 py-3 rounded-xl transition-all hover:bg-(--bg-main) text-(--text-muted)"
          active-class="bg-(--bg-main) !text-(--accent-main) font-semibold shadow-sm border border-(--border-main)">
          <component :is="item.icon" class="w-5 h-5 mr-3 transition-colors group-hover:text-(--accent-main)" />
          <span class="text-sm tracking-tight">{{ item.name }}</span>
        </router-link>
      </nav>

      <div class="flex-1 overflow-hidden"></div>

      <div class="p-6 mt-auto border-t border-(--border-main)">
        <div class="flex items-center space-x-3 p-3 bg-(--bg-main) rounded-2xl border border-(--border-main)">
          <div
            class="w-9 h-9 rounded-xl bg-(--accent-main)/10 text-(--accent-main) border border-(--accent-main)/20 flex items-center justify-center text-sm font-bold">
            {{ userName.charAt(0) }}
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-[11px] font-bold truncate">{{ userName }}</p>
            <p class="text-[9px] text-(--text-muted) uppercase font-medium">Boshqaruvchi</p>
          </div>
          <button @click="handleLogout"
            class="p-2 text-(--text-muted) hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"
            title="Chiqish">
            <ArrowRightOnRectangleIcon class="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col min-w-0">
      <header
        class="sticky top-0 z-30 bg-(--bg-main)/80 backdrop-blur-md px-8 flex justify-between items-center h-20 border-b border-(--border-main)">
        <div class="flex items-center space-x-4">
          <div class="flex flex-col">
            <h1 class="text-lg font-bold tracking-tight text-(--text-main)">{{ currentRouteName }}</h1>
            <div class="flex items-center space-x-2">
              <span class="text-[10px] text-(--text-muted) uppercase tracking-widest">SavdoPro</span>
            </div>
          </div>
        </div>

        <div class="flex items-center space-x-3">
          <!-- Theme Toggle -->
          <button @click="toggleDarkMode"
            class="p-2.5 rounded-xl border border-(--border-main) bg-(--bg-surface) hover:border-(--text-muted) shadow-sm transition-all text-(--text-main)"
            :title="isDark ? 'Yorug\' rejim' : 'Qorong\'u rejim'">
            <SunIcon v-if="isDark" class="w-4 h-4" />
            <MoonIcon v-else class="w-4 h-4" />
          </button>

          <div
            class="hidden sm:flex items-center space-x-2 px-3 py-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5">
            <div class="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
            <span class="text-[10px] font-bold uppercase tracking-widest text-emerald-600">Online</span>
          </div>
        </div>
      </header>

      <main class="flex-1 p-8 overflow-auto">
        <router-view v-slot="{ Component }">
          <transition name="fade-slide" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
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

::-webkit-scrollbar {
  width: 4px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  @apply bg-(--border-main) rounded-full opacity-50;
}

::-webkit-scrollbar-thumb:hover {
  @apply bg-(--text-muted)/30;
}

.custom-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: var(--border-main) transparent;
}
</style>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useToast } from '../composables/useToast'

const toast = useToast()
import {
  HomeIcon,
  TagIcon,
  ShoppingCartIcon,
  CreditCardIcon,
  SunIcon,
  MoonIcon,
  ArrowRightOnRectangleIcon,
  ArrowTrendingUpIcon,
  ExclamationTriangleIcon
} from '@heroicons/vue/24/outline'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const isDark = ref(false)

const toggleDarkMode = () => {
  isDark.value = !isDark.value
  applyTheme()
}

const applyTheme = () => {
  if (isDark.value) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }
}

onMounted(() => {
  const savedTheme = localStorage.getItem('theme')
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    isDark.value = true
  }
  applyTheme()
})

const currentRouteName = computed(() => {
  const names: Record<string, string> = {
    'Dashboard': 'Bosh sahifa',
    'Landing': 'Kirish',
    'Categories': 'Kategoriyalar',
    'Products': 'Mahsulotlar',
    'Sales': 'Sotuv',
    'Debts': 'Qarzlar',
    'AdminShops': "Do'konlar"
  }
  return names[route.name as string] || route.name
})

const navItems = computed(() => {
  return [
    { name: 'Bosh sahifa', path: '/dashboard', icon: HomeIcon },
    { name: 'Kategoriyalar', path: '/categories', icon: TagIcon },
    { name: 'Mahsulotlar', path: '/products', icon: ShoppingCartIcon },
    { name: 'Kam qolganlar', path: '/low-stock', icon: ExclamationTriangleIcon },
    { name: 'Ko\'p sotilganlar', path: '/top-selling', icon: ArrowTrendingUpIcon },
    { name: 'Qarzlar', path: '/debts', icon: CreditCardIcon },
    { name: 'Sotuv', path: '/sales', icon: ShoppingCartIcon },
  ]
})

const userName = computed(() => {
  return authStore.user?.shopName || authStore.user?.name || 'Foydalanuvchi'
})

const handleLogout = () => {
  authStore.logout()
  toast.show('Tizimdan muvaffaqiyatli chiqdingiz', 'info')
  router.push('/login')
}
</script>
