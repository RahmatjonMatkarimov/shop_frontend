<template>
  <div class="h-full flex flex-col relative pb-32 transition-colors duration-300">

    <!-- Header & Search -->
    <div class="mb-8 relative z-50">
      <div class="flex justify-between items-center mb-6">
        <div>
          <h2 class="text-2xl font-bold text-(--text-main) tracking-tight transition-colors">Sotuv bo'limi</h2>
          <p class="text-[10px] font-bold text-(--text-muted) mt-1 uppercase tracking-widest leading-none">Tezkor savdo
            va xizmat ko'rsatish</p>
        </div>
      </div>

      <div class="relative group">
        <div class="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
          <MagnifyingGlassIcon
            class="h-5 w-5 text-(--text-muted) group-focus-within:text-(--accent-main) transition-colors" />
        </div>
        <input v-model="searchQuery" @input="handleSearch" type="text" placeholder="Mahsulot nomi yoki shtrix-kodi..."
          class="minimal-input block w-full pl-16! pr-14 py-4 font-bold" />
        <div class="absolute inset-y-0 right-0 pr-5 flex items-center">
          <button v-if="searchQuery" @click="clearSearch"
            class="p-1.5 text-(--text-muted) hover:text-(--text-main) bg-(--bg-surface) border border-(--border-main) rounded-xl transition-all shadow-sm">
            <XMarkIcon class="h-4 w-4" />
          </button>
        </div>

        <!-- Search Suggestions -->
        <transition name="modal">
          <div v-if="filteredProducts.length > 0"
            class="absolute left-0 right-0 top-full mt-3 bg-(--bg-surface) border border-(--border-main) rounded-2xl shadow-2xl overflow-hidden max-h-[440px] overflow-y-auto z-50 animate-in fade-in slide-in-from-top-2 duration-200">
            <button v-for="p in filteredProducts" :key="p.id" @click="addItemToCart(p)"
              class="w-full flex items-center justify-between p-5 hover:bg-(--bg-main) border-b border-(--border-main) last:border-0 text-left transition-all group">
              <div class="flex items-center gap-5">
                <div
                  class="w-12 h-12 bg-(--bg-main) border border-(--border-main) rounded-xl flex items-center justify-center text-(--text-muted) group-hover:bg-(--accent-main) group-hover:border-(--accent-main) group-hover:text-(--accent-contrast) transition-all">
                  <ArchiveBoxIcon class="w-6 h-6" />
                </div>
                <div>
                  <p class="text-sm font-bold text-(--text-main) tracking-tight uppercase">{{ p.name }}</p>
                  <p class="text-[10px] font-bold text-(--text-muted) uppercase tracking-widest mt-1">{{ p.quantity }}
                    {{ p.unit || 'dona' }} zaxirada</p>
                </div>
              </div>
              <div class="flex items-center gap-8">
                <p class="text-base font-bold text-(--text-main)">{{ formatCurrency(p.price) }}</p>
                <div
                  class="w-10 h-10 rounded-xl bg-(--accent-main)/5 border border-(--accent-main)/10 flex items-center justify-center group-hover:bg-(--accent-main) group-hover:border-(--accent-main) transition-all">
                  <PlusIcon class="w-5 h-5 text-(--accent-main) group-hover:text-(--accent-contrast)" />
                </div>
              </div>
            </button>
          </div>
        </transition>
      </div>
    </div>

    <!-- Cart Content -->
    <div class="flex-1 overflow-hidden flex flex-col">
      <div v-if="cart.length === 0"
        class="flex-1 flex flex-col items-center justify-center text-(--text-muted) bg-(--bg-main)/20 rounded-3xl border border-dashed border-(--border-main) m-1">
        <div class="w-24 h-24 bg-(--bg-main) rounded-full flex items-center justify-center mb-6 shadow-inner">
          <ShoppingCartIcon class="w-10 h-10 opacity-20" />
        </div>
        <p class="text-xs font-bold uppercase tracking-[0.2em]">Savatcha hozircha bo'sh</p>
        <p class="text-[10px] font-medium mt-2 opacity-50">Sotuv qilish uchun mahsulot tanlang</p>
      </div>

      <div v-else class="flex-1 overflow-y-auto pr-1 py-1 space-y-4 custom-scrollbar px-1">
        <transition-group name="list">
          <div v-for="item in cart" :key="item.id"
            class="minimal-card p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-6 border-(--border-main) hover:bg-(--bg-surface)/40 transition-all duration-300 relative group overflow-hidden">
            <div
              class="absolute top-0 left-0 w-1 h-full bg-(--accent-main) opacity-0 group-hover:opacity-100 transition-opacity">
            </div>

            <div class="flex items-center flex-1 gap-5">
              <div
                class="w-14 h-14 bg-(--bg-main) border border-(--border-main) rounded-2xl flex items-center justify-center text-(--text-muted) shadow-sm group-hover:scale-110 transition-transform">
                <ArchiveBoxIcon class="w-7 h-7" />
              </div>
              <div class="min-w-0">
                <p class="text-base font-bold text-(--text-main) tracking-tight uppercase truncate">{{ item.name }}</p>
                <div class="flex items-center gap-4 mt-1.5">
                  <span class="text-sm font-bold text-(--accent-main)">{{ formatCurrency(item.price) }}</span>
                  <span class="w-1 h-1 rounded-full bg-(--border-main)"></span>
                  <span class="text-[10px] font-bold text-(--text-muted) uppercase tracking-wider">Jami: {{
                    formatCurrency(item.price * item.quantity) }}</span>
                </div>
              </div>
            </div>

            <div class="flex items-center justify-between sm:justify-end gap-8">
              <div class="flex items-center bg-(--bg-main) rounded-xl border border-(--border-main) p-1 shadow-sm">
                <button @click="updateQuantity(item.id, -1)"
                  class="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-(--bg-surface) text-(--text-muted) hover:text-(--text-main) transition-all">
                  <MinusIcon class="w-4 h-4" />
                </button>
                <input type="number" v-model.number="item.quantity" @change="setExactQuantity(item.id, item.quantity)"
                  class="w-16 text-center bg-transparent border-0 focus:ring-0 font-bold text-(--text-main) text-sm px-1 selection:bg-(--accent-main)/30" />
                <button @click="updateQuantity(item.id, 1)"
                  class="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-(--bg-surface) text-(--text-muted) hover:text-(--text-main) transition-all">
                  <PlusIcon class="w-4 h-4" />
                </button>
              </div>

              <button @click="removeItem(item.id)"
                class="p-2.5 text-(--text-muted) hover:text-(--danger) hover:bg-(--danger)/10 bg-(--bg-main) border border-(--border-main) rounded-xl transition-all shadow-sm">
                <TrashIcon class="w-5 h-5" />
              </button>
            </div>
          </div>
        </transition-group>
      </div>
    </div>

    <!-- Checkout Footer -->
    <div class="fixed bottom-8 left-8 right-8 lg:left-80 lg:right-10 z-40">
      <div
        class="bg-(--bg-surface)/80 backdrop-blur-xl border border-white/20 dark:border-white/5 p-8 rounded-3xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-10 overflow-hidden relative">
        <div class="absolute inset-0 bg-linear-to-r from-(--accent-main)/5 to-transparent pointer-events-none"></div>

        <div class="flex flex-col relative">
          <span class="text-[10px] font-bold text-(--text-muted) uppercase tracking-widest mb-2">Umumiy summa</span>
          <span class="text-4xl font-bold text-(--text-main) tracking-tight">{{ formatCurrency(totalAmount) }}</span>
        </div>

        <div class="flex gap-4 relative">
          <button @click="showScanner = true"
            class="flex items-center justify-center aspect-square h-14 bg-(--bg-surface) border border-(--border-main) text-(--text-muted) hover:text-(--text-main) hover:border-(--accent-main)/30 hover:shadow-lg rounded-2xl transition-all group shrink-0 shadow-sm"
            title="Skaner">
            <CameraIcon class="w-7 h-7 group-hover:scale-110 transition-transform" />
          </button>

          <button @click="handleCheckout" :disabled="cart.length === 0 || loading"
            class="flex-1 lg:min-w-[280px] bg-(--accent-main) text-(--accent-contrast) rounded-2xl py-4 px-10 text-xs font-bold uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-30 disabled:grayscale disabled:cursor-not-allowed shadow-xl shadow-(--accent-main)/25 flex items-center justify-center gap-3">
            <CheckCircleIcon class="w-6 h-6" />
            Yakunlash (F10)
          </button>
        </div>
      </div>
    </div>

    <BarcodeScanner v-if="showScanner" :is-continuous="true" @scan="handleCameraScan" @close="showScanner = false" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import {
  MagnifyingGlassIcon,
  XMarkIcon,
  ArchiveBoxIcon,
  ShoppingCartIcon,
  PlusIcon,
  MinusIcon,
  TrashIcon,
  CheckCircleIcon,
  CameraIcon
} from '@heroicons/vue/24/outline'

import { productService } from '../services/product.service'
import { saleService } from '../services/sale.service'
import { formatCurrency } from '../utils/format'
import { playScanSound } from '../utils/sound'
import { useToast } from '../composables/useToast'
import BarcodeScanner from '../components/BarcodeScanner.vue'

const toast = useToast()

const products = ref<any[]>([])
const filteredProducts = ref<any[]>([])
const cart = ref<any[]>([])
const searchQuery = ref('')
const loading = ref(false)
const showScanner = ref(false)

const handleCameraScan = (decodedText: string) => {
  processBarcodeScanned(decodedText);
}

const loadProducts = async () => {
  try {
    products.value = await productService.getProducts()
  } catch (error) {
    console.error('Products load failed', error)
  }
}

const handleShortcut = (e: KeyboardEvent) => {
  if (e.key === 'F10') {
    e.preventDefault()
    handleCheckout()
  }
}

onMounted(() => {
  loadProducts()
  window.addEventListener('keydown', handleBarcodeScanner)
  window.addEventListener('keydown', handleShortcut)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleBarcodeScanner)
  window.removeEventListener('keydown', handleShortcut)
})

let barcodeBuffer = ''
let barcodeTimeout: ReturnType<typeof setTimeout> | null = null

const handleBarcodeScanner = (e: KeyboardEvent) => {
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement).tagName)) return
  if (barcodeTimeout) clearTimeout(barcodeTimeout)
  if (e.key !== 'Enter') {
    if (e.key.length === 1) barcodeBuffer += e.key
  } else {
    if (barcodeBuffer.length > 0) {
      processBarcodeScanned(barcodeBuffer)
      barcodeBuffer = ''
    }
  }
  barcodeTimeout = setTimeout(() => { barcodeBuffer = '' }, 100)
}

const processBarcodeScanned = (barcode: string) => {
  const match = products.value.find(p => p.barcode === barcode || p.boxBarcode === barcode)
  if (match) {
    addItemToCart(match)
    toast.show(`Mahsulot qo'shildi: ${match.name}`, 'success')
  } else {
    playScanSound('error')
    toast.show(`Mahsulot topilmadi`, 'error')
  }
}

const handleSearch = () => {
  const query = searchQuery.value.trim().toLowerCase()
  if (!query) {
    filteredProducts.value = []
    return
  }
  const exact = products.value.find(p => p.barcode === query || p.boxBarcode === query)
  if (exact && query.length >= 8) {
    addItemToCart(exact)
    return
  }
  filteredProducts.value = products.value.filter(
    p => p.name.toLowerCase().includes(query) || (p.barcode && p.barcode.includes(query))
  ).slice(0, 5)
}

const clearSearch = () => {
  searchQuery.value = ''
  filteredProducts.value = []
}

const addItemToCart = (product: any) => {
  const existing = cart.value.find(item => item.id === product.id)
  if (existing) {
    existing.quantity += 1
  } else {
    cart.value.unshift({ ...product, quantity: 1 })
  }
  playScanSound('scan')
  clearSearch()
}

const updateQuantity = (id: number, delta: number) => {
  const item = cart.value.find(i => i.id === id)
  if (item) {
    const newQty = item.quantity + delta
    if (newQty > 0) item.quantity = newQty
  }
}

const setExactQuantity = (id: number, val: any) => {
  const item = cart.value.find(i => i.id === id)
  if (item) {
    const num = parseFloat(val)
    if (!isNaN(num) && num > 0) item.quantity = num
  }
}

const removeItem = (id: number) => {
  if (confirm("O'chirilsinmi?")) {
    cart.value = cart.value.filter(item => item.id !== id)
  }
}

const totalAmount = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
})

const handleCheckout = async () => {
  if (cart.value.length === 0 || loading.value) return
  loading.value = true
  try {
    await saleService.createSale({
      items: cart.value.map(item => ({
        productId: item.id,
        quantity: item.quantity,
        price: item.price
      })),
      totalAmount: totalAmount.value
    })
    toast.show('Sotuv muvaffaqiyatli yakunlandi! 🎉', 'success',)
    playScanSound('pay')
    cart.value = []
    loadProducts()
  } catch (error: any) {
    toast.show(error.message || 'Xatolik yuz berdi', 'error')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(10px);
}

.list-enter-active,
.list-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}
</style>
