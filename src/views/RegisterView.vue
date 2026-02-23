<template>
  <div
    class="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-500 bg-(--bg-main)">
    <div class="w-full max-w-md space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">

      <!-- Logo & Branding -->
      <div class="text-center">
        <div
          class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-(--accent-main) shadow-2xl shadow-(--accent-main)/30 mb-6 transform hover:scale-110 rotate-3 transition-transform duration-500">
          <span class="text-3xl font-black text-(--accent-contrast) leading-none">S</span>
        </div>
        <h1 class="text-3xl font-extrabold text-(--text-main) tracking-tight mb-2">
          Savdo<span class="text-(--accent-main)">Pro</span>
        </h1>
        <p class="text-[10px] font-bold text-(--text-muted) uppercase tracking-[0.3em] leading-none">Smart Retail
          Solution</p>
      </div>

      <!-- Form Container -->
      <div
        class="bg-(--bg-surface) border border-(--border-main) rounded-[2.5rem] p-8 sm:p-10 shadow-2xl relative overflow-hidden group">
        <div class="absolute top-0 left-0 w-full h-1 bg-(--accent-main)/30"></div>

        <div class="mb-8">
          <h2 class="text-2xl font-bold text-(--text-main) tracking-tight">Ro'yxatdan o'tish</h2>
          <p class="text-sm font-medium text-(--text-muted) mt-2">Yangi hisob yarating va biznesingizni boshqaring.</p>
        </div>

        <form @submit.prevent="onSubmit" class="space-y-6">
          <div class="grid grid-cols-1 gap-5">
            <div class="group/input">
              <label
                class="block text-[10px] font-bold text-(--text-muted) mb-2 uppercase tracking-widest ml-1 group-focus-within/input:text-(--accent-main) transition-colors">To'liq
                ism</label>
              <input v-model="name" type="text" required placeholder="Ismingizni kiriting"
                class="minimal-input w-full font-bold py-4 px-6 text-sm" />
            </div>

            <div class="group/input">
              <label
                class="block text-[10px] font-bold text-(--text-muted) mb-2 uppercase tracking-widest ml-1 group-focus-within/input:text-(--accent-main) transition-colors">Do'kon
                nomi</label>
              <input v-model="shopName" type="text" placeholder="Do'koningiz nomi"
                class="minimal-input w-full font-bold py-4 px-6 text-sm" />
            </div>

            <div class="group/input">
              <label
                class="block text-[10px] font-bold text-(--text-muted) mb-2 uppercase tracking-widest ml-1 group-focus-within/input:text-(--accent-main) transition-colors">Login</label>
              <input v-model="email" type="text" required placeholder="Login tanlang"
                class="minimal-input w-full font-bold py-4 px-6 text-sm" />
            </div>

            <div class="group/input">
              <label
                class="block text-[10px] font-bold text-(--text-muted) mb-2 uppercase tracking-widest ml-1 group-focus-within/input:text-(--accent-main) transition-colors">Parol</label>
              <input v-model="password" type="password" required placeholder="••••••••"
                class="minimal-input w-full font-bold py-4 px-6 text-sm" />
            </div>
          </div>

          <div v-if="error"
            class="p-5 border border-(--danger)/20 bg-(--danger)/5 text-(--danger) rounded-2xl text-[11px] font-bold uppercase tracking-tight flex items-center gap-3 animate-in shake-in duration-500">
            <XCircleIcon class="w-5 h-5 shrink-0" />
            {{ error }}
          </div>

          <button type="submit" :disabled="loading"
            class="w-full flex justify-center items-center py-5 bg-(--accent-main) text-(--accent-contrast) rounded-2xl text-xs font-bold uppercase tracking-[0.15em] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-30 disabled:grayscale disabled:cursor-not-allowed shadow-xl shadow-(--accent-main)/25 relative overflow-hidden group/btn">
            <span v-if="loading" class="flex items-center">
              <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-current" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                </path>
              </svg>
              Yaratilmoqda...
            </span>
            <span v-else class="flex items-center gap-2">
              Hisob yaratish
              <UserPlusIcon class="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </span>
            <div
              class="absolute inset-0 bg-white/10 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 pointer-events-none">
            </div>
          </button>
        </form>

        <div class="mt-10 text-center relative z-10">
          <router-link to="/login"
            class="text-[10px] font-bold text-(--text-muted) hover:text-(--accent-main) uppercase tracking-widest transition-all inline-flex items-center gap-2 group/link">
            Hisobingiz bormi?
            <span
              class="text-(--text-main) group-hover/link:underline decoration-2 underline-offset-4 decoration-(--accent-main)">Tizimga
              kirish</span>
          </router-link>
        </div>
      </div>

      <!-- Footer Copyright -->
      <p class="text-center text-[10px] font-medium text-(--text-muted)/40 uppercase tracking-[0.2em] pt-4">
        © 2024 SavdoPro Ecosystem. All rights reserved.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { XCircleIcon, UserPlusIcon } from '@heroicons/vue/24/outline'
import { useToast } from '../composables/useToast'

const router = useRouter()
const authStore = useAuthStore()

const name = ref('')
const shopName = ref('')
const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const toast = useToast()

const onSubmit = async () => {
  error.value = ''
  loading.value = true
  try {
    await authStore.register({
      name: name.value,
      shopName: shopName.value,
      email: email.value,
      password: password.value
    })
    router.push('/login')
  } catch (e: any) {
    error.value = e.response?.data?.message || 'Registration failed. Please try again.'
    toast.show(error.value, 'error')
  } finally {
    loading.value = false
  }
}
</script>
