<template>
  <div class="space-y-8 min-h-full pb-20 relative transition-colors duration-300">
    <div class="flex justify-between items-center">
      <div>
        <h2 class="text-2xl font-bold text-(--text-main) tracking-tight transition-colors">Kategoriyalar</h2>
        <p class="text-[10px] font-bold text-(--text-muted) mt-1 uppercase tracking-widest leading-none">Mahsulotlarni
          guruhlash va saralash</p>
      </div>
      <button @click="openAddModal"
        class="minimal-button-primary inline-flex items-center shadow-lg shadow-(--accent-main)/20">
        <PlusIcon class="w-5 h-5 mr-2" />
        Yangi Kategoriya
      </button>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="flex justify-center items-center py-24">
      <div class="relative w-12 h-12">
        <div class="absolute inset-0 border-4 border-(--accent-main)/10 rounded-full"></div>
        <div class="absolute inset-0 border-4 border-t-(--accent-main) rounded-full animate-spin"></div>
      </div>
    </div>

    <template v-else>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <div v-if="categories.length === 0"
          class="col-span-full py-32 minimal-card flex flex-col items-center justify-center text-(--text-muted)">
          <div class="w-20 h-20 bg-(--bg-main) rounded-full flex items-center justify-center mb-6">
            <FolderIcon class="w-10 h-10 opacity-20" />
          </div>
          <p class="text-sm font-bold uppercase tracking-widest">Kategoriyalar bo'sh</p>
        </div>

        <div v-for="item in categories" :key="item.id" @click="goToProducts(item)"
          class="minimal-card p-6 flex flex-col group cursor-pointer hover:bg-(--bg-main)/40 transition-all duration-300 border-(--border-main) relative overflow-hidden">
          <div class="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <div
              class="flex items-center space-x-1.5 transform translate-x-2 group-hover:translate-x-0 transition-transform">
              <button @click.stop="openEdit(item)"
                class="p-2 text-(--text-muted) hover:text-(--accent-main) hover:bg-(--accent-main)/10 bg-(--bg-surface) border border-(--border-main) rounded-xl transition-all shadow-sm">
                <PencilIcon class="w-4 h-4" />
              </button>
              <button @click.stop="handleDelete(item.id)"
                class="p-2 text-(--text-muted) hover:text-(--danger) hover:bg-(--danger)/10 bg-(--bg-surface) border border-(--border-main) rounded-xl transition-all shadow-sm">
                <TrashIcon class="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            class="w-14 h-14 bg-(--bg-main) border border-(--border-main) rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-(--accent-main) group-hover:border-(--accent-main) transition-all duration-500 group-hover:scale-110 group-hover:-rotate-3">
            <FolderIcon class="w-6 h-6 text-(--text-muted) group-hover:text-(--accent-contrast) transition-colors" />
          </div>

          <div class="flex-1 min-w-0">
            <h3 class="font-bold text-(--text-main) text-lg tracking-tight transition-colors pr-20">{{ item.name }}</h3>
            <div class="flex items-center mt-3">
              <span
                class="inline-flex items-center px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-tight border border-(--border-main) bg-(--bg-main)/50 text-(--text-muted) group-hover:border-(--accent-main)/20 group-hover:text-(--accent-main) transition-colors">
                {{ item._count?.products || 0 }} mahsulot
              </span>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Category Form Modal -->
    <transition name="modal">
      <div v-if="modalVisible"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
        <div
          class="bg-(--bg-surface) border border-(--border-main) rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in duration-300">
          <div class="px-8 py-6 border-b border-(--border-main) flex justify-between items-center bg-(--bg-main)/30">
            <div>
              <h3 class="text-lg font-bold tracking-tight text-(--text-main)">{{ modalTitle }}</h3>
              <p class="text-[10px] font-bold text-(--text-muted) uppercase tracking-widest mt-0.5">Nomini kiriting</p>
            </div>
            <button @click="modalVisible = false"
              class="p-2 text-(--text-muted) hover:text-(--text-main) bg-(--bg-surface) border border-(--border-main) rounded-xl transition-colors shadow-sm">
              <XMarkIcon class="w-5 h-5" />
            </button>
          </div>

          <div class="p-8 space-y-6">
            <div>
              <label
                class="block text-[10px] font-bold text-(--text-muted) mb-2.5 uppercase tracking-widest ml-1">Kategoriya
                nomi</label>
              <input v-model="form.name" type="text" v-focus placeholder="Masalan: Ichimliklar"
                @keyup.enter="handleSave" class="minimal-input w-full font-bold px-5 py-3.5" />
            </div>

            <div class="flex gap-4">
              <button @click="modalVisible = false" class="minimal-button-secondary flex-1 py-4">
                Bekor
              </button>
              <button @click="handleSave" class="minimal-button-primary flex-1 py-4 shadow-lg shadow-(--accent-main)/20"
                :disabled="!form.name.trim()">
                Saqlash
              </button>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import {
  FolderIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  XMarkIcon
} from '@heroicons/vue/24/outline'

import { categoryService } from '../services/category.service'
import { useToast } from '../composables/useToast'

const toast = useToast()
const router = useRouter()
const categories = ref<any[]>([])
const loading = ref(true)

const modalVisible = ref(false)
const editId = ref<number | null>(null)
const modalTitle = computed(() => editId.value ? 'Tahrirlash' : 'Yangi kategoriya')
const form = ref({ name: '' })

// Custom directive to focus input
const vFocus = {
  mounted: (el: HTMLInputElement) => el.focus()
}

const fetchData = async () => {
  loading.value = true
  try {
    categories.value = await categoryService.getCategories()
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchData()
})

const openAddModal = () => {
  editId.value = null
  form.value = { name: '' }
  modalVisible.value = true
}

const openEdit = (cat: any) => {
  editId.value = cat.id
  form.value = { name: cat.name }
  modalVisible.value = true
}

const handleSave = async () => {
  if (!form.value.name.trim()) return

  try {
    if (editId.value) {
      await categoryService.updateCategory(editId.value, { name: form.value.name })
      toast.show('Kategoriya yangilandi', 'success')
    } else {
      await categoryService.createCategory({ name: form.value.name })
      toast.show('Kategoriya qo\'shildi', 'success')
    }
    modalVisible.value = false
    fetchData()
  } catch (error) {
    toast.show('Xatolik yuz berdi', 'error')
  }
}

const handleDelete = async (id: number) => {
  if (confirm("Ishonchingiz komilmi?")) {
    try {
      await categoryService.deleteCategory(id)
      toast.show("Kategoriya o'chirildi", 'info')
      fetchData()
    } catch (error) {
      toast.show("O'chirishda xatolik yuz berdi", 'error')
    }
  }
}

const goToProducts = (cat: any) => {
  router.push({ name: 'Products', query: { categoryId: cat.id, categoryName: cat.name } })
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
