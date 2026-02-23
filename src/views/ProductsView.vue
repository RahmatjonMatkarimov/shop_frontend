<template>
  <div class="space-y-8 min-h-full pb-20 relative transition-colors duration-300">
    <!-- Header & Search -->
    <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
      <div class="flex items-center">
        <button v-if="categoryIdParam" @click="router.push('/categories')"
          class="mr-4 p-2 text-(--text-muted) hover:text-(--accent-main) bg-(--bg-surface) border border-(--border-main) rounded-xl transition-all shadow-sm">
          <ChevronLeftIcon class="w-5 h-5" />
        </button>
        <div>
          <h2 class="text-2xl font-bold text-(--text-main) tracking-tight transition-colors">
            {{ categoryIdParam ? (route.query.categoryName as string || 'Kategoriya') : 'Mahsulotlar' }}
          </h2>
          <p class="text-[10px] font-bold text-(--text-muted) mt-1 uppercase tracking-widest leading-none">Ombor hisobi
            va monitoring</p>
        </div>
      </div>

      <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto">
        <div class="relative flex-1 lg:w-80 group">
          <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <MagnifyingGlassIcon
              class="h-4 w-4 text-(--text-muted) group-focus-within:text-(--accent-main) transition-colors" />
          </div>
          <input v-model="searchQuery" type="text" placeholder="Mahsulotlarni qidirish..."
            class="minimal-input w-full pl-14! pr-10 py-3.5 transition-all placeholder-(--text-muted)/50 font-medium" />
          <div class="absolute inset-y-0 right-0 pr-1.5 flex items-center">
            <button @click="openSearchScanner"
              class="p-2 text-(--text-muted) hover:text-(--accent-main) hover:bg-(--bg-main) rounded-lg transition-all"
              title="Shtrix-kodni skanerlash">
              <CameraIcon class="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="flex justify-center items-center py-24">
      <div class="relative w-12 h-12">
        <div class="absolute inset-0 border-4 border-(--accent-main)/10 rounded-full"></div>
        <div class="absolute inset-0 border-4 border-t-(--accent-main) rounded-full animate-spin"></div>
      </div>
    </div>

    <template v-else>
      <div class="minimal-card overflow-hidden">
        <div v-if="filteredProducts.length === 0"
          class="py-32 flex flex-col items-center justify-center text-(--text-muted)">
          <div class="w-20 h-20 bg-(--bg-main) rounded-full flex items-center justify-center mb-6">
            <MagnifyingGlassIcon class="w-10 h-10 opacity-20" />
          </div>
          <p class="text-sm font-bold uppercase tracking-widest">Hech narsa topilmadi</p>
          <p class="text-xs mt-2 opacity-60">Qidiruv so'rovini o'zgartirib ko'ring</p>
        </div>

        <div v-else class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-(--bg-main)/50 border-b border-(--border-main)">
                <th class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest w-16">No</th>
                <th class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest">Mahsulot</th>
                <th class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest">Narxi</th>
                <th class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest">Mavjud</th>
                <th class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest text-right">
                  Amallar</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-(--border-main)/50">
              <tr v-for="(item, index) in filteredProducts" :key="item.id"
                class="hover:bg-(--bg-main)/40 transition-colors group">
                <td class="px-8 py-5 text-xs font-bold text-(--text-muted)">{{ index + 1 }}</td>
                <td class="px-8 py-5">
                  <div class="flex items-center gap-4">
                    <div
                      class="w-10 h-10 rounded-xl bg-(--bg-main) border border-(--border-main) flex items-center justify-center transition-transform group-hover:scale-105">
                      <ArchiveBoxIcon class="w-5 h-5 text-(--text-muted)" v-if="item.unit !== 'kg'" />
                      <ScaleIcon class="w-5 h-5 text-(--text-muted)" v-else />
                    </div>
                    <div>
                      <p class="text-sm font-bold text-(--text-main) tracking-tight">{{ item.name }}</p>
                      <p class="text-[10px] font-medium text-(--text-muted) uppercase tracking-wider mt-0.5">
                        {{ item.category?.name || 'Kategoriyasiz' }}
                      </p>
                    </div>
                  </div>
                </td>
                <td class="px-8 py-5 text-sm font-bold text-(--text-main)">{{ formatCurrency(item.price) }}</td>
                <td class="px-8 py-5">
                  <span
                    class="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-tight border"
                    :class="item.quantity <= 5 ? 'border-(--danger)/20 text-(--danger) bg-(--danger)/5 animate-pulse' : 'border-(--border-main) text-(--text-muted) bg-(--bg-main)'">
                    {{ item.quantity }} {{ item.unit || 'dona' }}
                  </span>
                </td>
                <td class="px-8 py-5">
                  <div
                    class="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                    <button @click="openEdit(item)"
                      class="p-2 text-(--text-muted) hover:text-(--accent-main) hover:bg-(--accent-main)/5 bg-(--bg-surface) border border-(--border-main) rounded-xl transition-all shadow-sm">
                      <PencilIcon class="w-4 h-4" />
                    </button>
                    <button @click="handleDelete(item.id)"
                      class="p-2 text-(--text-muted) hover:text-(--danger) hover:bg-(--danger)/5 bg-(--bg-surface) border border-(--border-main) rounded-xl transition-all shadow-sm">
                      <TrashIcon class="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </template>

    <!-- FAB -->
    <button @click="openTypeSelection"
      class="fixed bottom-10 right-10 w-16 h-16 bg-(--accent-main) text-(--accent-contrast) rounded-2xl flex items-center justify-center shadow-2xl shadow-(--accent-main)/40 hover:scale-110 hover:-rotate-6 active:scale-95 transition-all z-40 group">
      <PlusIcon class="w-8 h-8 transition-transform group-hover:rotate-90" />
      <div class="absolute inset-0 rounded-2xl bg-(--accent-main) animate-ping opacity-20 group-hover:opacity-40"></div>
    </button>

    <!-- Type Selection Modal -->
    <transition name="modal">
      <div v-if="selectionModalVisible"
        class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
        <div
          class="bg-(--bg-surface) border border-(--border-main) rounded-3xl shadow-2xl w-full max-w-sm p-8 animate-in fade-in zoom-in duration-300">
          <div class="flex justify-between items-center mb-8">
            <h3 class="text-sm font-bold uppercase tracking-[0.2em] text-(--text-muted)">Turini tanlang</h3>
            <button @click="selectionModalVisible = false"
              class="p-2 text-(--text-muted) hover:text-(--text-main) bg-(--bg-main) rounded-xl transition-colors">
              <XMarkIcon class="w-5 h-5" />
            </button>
          </div>

          <div class="grid grid-cols-1 gap-4">
            <button v-for="type in types" :key="type.value" @click="handleTypeSelect(type.value)"
              class="flex items-center p-5 border border-(--border-main) bg-(--bg-main)/50 hover:bg-(--bg-surface) hover:border-(--accent-main) hover:shadow-lg hover:shadow-(--accent-main)/10 rounded-2xl transition-all text-left group">
              <div
                class="w-12 h-12 bg-(--bg-surface) border border-(--border-main) rounded-xl flex items-center justify-center mr-5 shadow-sm transition-colors group-hover:border-(--accent-main)/30">
                <component :is="type.icon" class="w-6 h-6 text-(--text-muted) group-hover:text-(--accent-main)" />
              </div>
              <div class="flex-1">
                <p class="text-sm font-bold text-(--text-main) group-hover:text-(--accent-main) transition-colors">{{
                  type.label }}</p>
                <p class="text-[10px] font-medium text-(--text-muted) uppercase tracking-widest mt-1">{{ type.desc }}
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </transition>

    <!-- Product Form Modal -->
    <transition name="modal">
      <div v-if="modalVisible"
        class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
        <div
          class="bg-(--bg-surface) border border-(--border-main) rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300">
          <div class="px-8 py-6 border-b border-(--border-main) flex justify-between items-center">
            <div>
              <h3 class="text-lg font-bold tracking-tight text-(--text-main)">{{ editId ? "Ma'lumotlarni tahrirlash" :
                "Yangi mahsulot qo'shish" }}</h3>
              <p class="text-[10px] font-bold text-(--text-muted) uppercase tracking-widest mt-1">Barcha maydonlarni
                to'ldiring</p>
            </div>
            <button @click="modalVisible = false"
              class="p-2 text-(--text-muted) hover:text-(--text-main) bg-(--bg-main) rounded-xl transition-colors">
              <XMarkIcon class="w-5 h-5" />
            </button>
          </div>

          <div class="p-8 overflow-y-auto flex-1 space-y-6">
            <div class="space-y-5">
              <div>
                <label
                  class="block text-[10px] font-bold text-(--text-muted) mb-2.5 uppercase tracking-widest ml-1">Mahsulot
                  nomi</label>
                <input v-model="form.name" type="text" class="minimal-input w-full font-semibold px-5 py-3.5" />
              </div>

              <div class="grid grid-cols-2 gap-5">
                <div>
                  <label
                    class="block text-[10px] font-bold text-(--text-muted) mb-2.5 uppercase tracking-widest ml-1">Sotish
                    narxi</label>
                  <div class="relative">
                    <input v-model="form.price" type="number" class="minimal-input w-full font-bold px-5 py-3.5" />
                    <span
                      class="absolute right-5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-(--text-muted) uppercase">UZS</span>
                  </div>
                </div>
                <div>
                  <label
                    class="block text-[10px] font-bold text-(--text-muted) mb-2.5 uppercase tracking-widest ml-1">Tan
                    narxi</label>
                  <div class="relative">
                    <input v-model="form.costPrice" type="number"
                      class="minimal-input w-full font-bold px-5 py-3.5 opacity-80" />
                    <span
                      class="absolute right-5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-(--text-muted) uppercase">UZS</span>
                  </div>
                </div>
              </div>

              <div v-if="activeType === 'barcode'">
                <label
                  class="block text-[10px] font-bold text-(--text-muted) mb-2.5 uppercase tracking-widest ml-1">Shtrix-kod</label>
                <div class="relative">
                  <input v-model="form.barcode" type="text" placeholder="Skanerlang yoki kiriting"
                    class="minimal-input w-full font-bold px-5 py-3.5 tracking-wider" />
                  <button @click="openFormScanner"
                    class="absolute inset-y-0 right-2 px-3 flex items-center text-(--text-muted) hover:text-(--accent-main) transition-colors">
                    <CameraIcon class="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-5">
                <div>
                  <label class="block text-[10px] font-bold text-(--text-muted) mb-2.5 uppercase tracking-widest ml-1">
                    {{ activeType === 'kg' ? "Og'irlik" : "Miqdor" }}
                  </label>
                  <div class="relative">
                    <input v-model="form.quantity" type="number" :disabled="!!editId"
                      class="minimal-input w-full font-bold px-5 py-3.5 disabled:opacity-40 disabled:bg-(--bg-main)" />
                    <span
                      class="absolute right-5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-(--text-muted) uppercase">{{
                        activeType === 'kg' ? 'kg' : 'dona' }}</span>
                  </div>
                </div>
                <div>
                  <label
                    class="block text-[10px] font-bold text-(--text-muted) mb-2.5 uppercase tracking-widest ml-1">Kategoriya</label>
                  <div class="relative">
                    <select v-model="form.categoryId"
                      class="minimal-input w-full font-bold px-5 py-3.5 appearance-none">
                      <option :value="0">Tanlanmagan</option>
                      <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
                    </select>
                    <div class="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                      <ChevronLeftIcon class="w-4 h-4 text-(--text-muted) -rotate-90" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="p-8 pt-4 flex space-x-4 border-t border-(--border-main) bg-(--bg-main)/30">
            <button @click="modalVisible = false" class="minimal-button-secondary flex-1 py-4">
              Bekor qilish
            </button>
            <button @click="handleSave" class="minimal-button-primary flex-1 py-4 shadow-lg shadow-(--accent-main)/20">
              Saqlash
            </button>
          </div>
        </div>
      </div>
    </transition>

    <BarcodeScanner v-if="showScanner" @scan="handleCameraScan" @close="showScanner = false" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  MagnifyingGlassIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  XMarkIcon,
  ScaleIcon,
  ArchiveBoxIcon,
  QrCodeIcon,
  CameraIcon,
  ChevronLeftIcon
} from '@heroicons/vue/24/outline'

import { productService } from '../services/product.service'
import { categoryService } from '../services/category.service'
import { formatCurrency } from '../utils/format'
import { useToast } from '../composables/useToast'
import BarcodeScanner from '../components/BarcodeScanner.vue'

const toast = useToast()

const route = useRoute()
const router = useRouter()
const categoryIdParam = computed(() => Number(route.query.categoryId) || null)

const products = ref<any[]>([])
const categories = ref<any[]>([])
const loading = ref(true)
const searchQuery = ref('')

const modalVisible = ref(false)
const selectionModalVisible = ref(false)
const showScanner = ref(false)
const scannerTarget = ref<'search' | 'form'>('search')
const editId = ref<number | null>(null)
const activeType = ref<'kg' | 'dona' | 'barcode'>('dona')

const types = [
  { value: 'kg' as const, label: 'Kiloli', icon: ScaleIcon, desc: 'Vazn o\'lchovi' },
  { value: 'dona' as const, label: 'Donali', icon: ArchiveBoxIcon, desc: 'Sanaladigan' },
  { value: 'barcode' as const, label: 'Shtrix-kod', icon: QrCodeIcon, desc: 'Skanerlanuvchi' },
]

const handleCameraScan = (decodedText: string) => {
  if (scannerTarget.value === 'search') {
    searchQuery.value = decodedText;
  } else if (scannerTarget.value === 'form') {
    form.value.barcode = decodedText;
  }
}

const openSearchScanner = () => {
  scannerTarget.value = 'search'
  showScanner.value = true
}

const openFormScanner = () => {
  scannerTarget.value = 'form'
  showScanner.value = true
}

const form = ref({
  name: '',
  price: '',
  costPrice: '',
  barcode: '',
  quantity: '0',
  unit: 'dona',
  categoryId: 0,
})

const fetchData = async () => {
  loading.value = true
  try {
    const [p, c] = await Promise.all([
      productService.getProducts(),
      categoryService.getCategories(),
    ])
    products.value = p
    categories.value = c
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

const handleBarcodeScanner = (e: KeyboardEvent) => {
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement).tagName)) return
  if (barcodeTimeout) clearTimeout(barcodeTimeout)
  if (e.key !== 'Enter') {
    if (e.key.length === 1) barcodeBuffer += e.key
  } else {
    if (barcodeBuffer.length > 0) {
      searchQuery.value = barcodeBuffer
      barcodeBuffer = ''
    }
  }
  barcodeTimeout = setTimeout(() => { barcodeBuffer = '' }, 100)
}

onMounted(() => {
  fetchData()
  window.addEventListener('keydown', handleBarcodeScanner)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleBarcodeScanner)
})

let barcodeBuffer = ''
let barcodeTimeout: ReturnType<typeof setTimeout> | null = null

const filteredProducts = computed(() => {
  const query = searchQuery.value.toLowerCase()
  return products.value.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(query) || (p.barcode && p.barcode.includes(query))
    const matchesCategory = categoryIdParam.value ? p.categoryId === categoryIdParam.value : true
    return matchesSearch && matchesCategory
  }).sort((a, b) => a.name.localeCompare(b.name))
})

const openTypeSelection = () => {
  editId.value = null
  selectionModalVisible.value = true
}

const handleTypeSelect = (type: 'kg' | 'dona' | 'barcode') => {
  activeType.value = type
  form.value = {
    name: '',
    price: '',
    costPrice: '',
    barcode: '',
    quantity: '0',
    unit: type === 'kg' ? 'kg' : 'dona',
    categoryId: 0,
  }
  selectionModalVisible.value = false
  modalVisible.value = true
}

const openEdit = (p: any) => {
  editId.value = p.id
  activeType.value = p.unit === 'kg' ? 'kg' : p.barcode ? 'barcode' : 'dona'
  form.value = {
    name: p.name,
    price: p.price.toString(),
    costPrice: p.costPrice?.toString() || '',
    barcode: p.barcode || '',
    quantity: p.quantity.toString(),
    unit: p.unit || 'dona',
    categoryId: p.categoryId || 0,
  }
  modalVisible.value = true
}

const handleSave = async () => {
  if (!form.value.name || !form.value.price) {
    toast.show("Nomi va Narxi majburiy", 'warning')
    return
  }

  const payload: any = {
    name: form.value.name,
    price: parseFloat(form.value.price),
    costPrice: form.value.costPrice ? parseFloat(form.value.costPrice) : undefined,
    quantity: parseFloat(form.value.quantity),
    unit: form.value.unit,
    categoryId: form.value.categoryId || undefined,
    barcode: form.value.barcode || undefined,
  }

  try {
    if (editId.value) {
      await productService.updateProduct(editId.value, payload)
      toast.show("Mahsulot yangilandi", 'success')
    } else {
      await productService.createProduct(payload)
      toast.show("Mahsulot qo'shildi", 'success')
    }
    modalVisible.value = false
    fetchData()
  } catch (error) {
    toast.show("Xatolik yuz berdi", 'error')
  }
}

const handleDelete = async (id: number) => {
  if (confirm("Ishonchingiz komilmi?")) {
    try {
      await productService.deleteProduct(id)
      toast.show("Mahsulot o'chirildi", 'info')
      fetchData()
    } catch (error) {
      toast.show("O'chirishda xatolik yuz berdi", 'error')
    }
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
</style>
