<template>
  <div class="space-y-8 min-h-full pb-20 relative transition-colors duration-300">
    <!-- Header & Search -->
    <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
      <div>
        <h2 class="text-2xl font-bold text-(--text-main) tracking-tight transition-colors">Qarzlar</h2>
        <p class="text-[10px] font-bold text-(--text-muted) mt-1 uppercase tracking-widest leading-none">Mijozlar bilan
          o'zaro hisob-kitoblar</p>
      </div>

      <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto">
        <div class="relative flex-1 lg:w-80 group">
          <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <MagnifyingGlassIcon
              class="h-5 w-5 text-(--text-muted) group-focus-within:text-(--accent-main) transition-colors" />
          </div>
          <input v-model="searchQuery" type="text" placeholder="Mijoz ismi bo'yicha qidirish..."
            class="minimal-input block w-full pl-14! pr-4 py-3.5 font-bold" />
        </div>

        <div class="flex bg-(--bg-main) p-1 rounded-xl border border-(--border-main) shadow-sm">
          <button v-for="f in filters" :key="f.value" @click="filter = f.value" :class="[
            'px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all',
            filter === f.value
              ? 'bg-(--accent-main) text-(--accent-contrast) shadow-lg shadow-(--accent-main)/20'
              : 'text-(--text-muted) hover:text-(--text-main) hover:bg-(--bg-surface)'
          ]">
            {{ f.label }}
          </button>
        </div>

        <button @click="openAddModal"
          class="minimal-button-primary inline-flex items-center shadow-lg shadow-(--accent-main)/20 h-11 px-6">
          <PlusIcon class="w-5 h-5 mr-2" />
          Yangi Qarz
        </button>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="flex justify-center items-center py-24">
      <div class="relative w-12 h-12">
        <div class="absolute inset-0 border-4 border-(--accent-main)/10 rounded-full"></div>
        <div class="absolute inset-0 border-4 border-t-(--accent-main) rounded-full animate-spin"></div>
      </div>
    </div>

    <!-- Debt List -->
    <template v-else>
      <div class="grid grid-cols-1 gap-4">
        <div v-if="filteredDebts.length === 0"
          class="py-32 minimal-card flex flex-col items-center justify-center text-(--text-muted) bg-(--bg-main)/20 border-dashed">
          <div class="w-20 h-20 bg-(--bg-main) rounded-full flex items-center justify-center mb-6">
            <MagnifyingGlassIcon class="w-10 h-10 opacity-20" />
          </div>
          <p class="text-sm font-bold uppercase tracking-widest">Hech narsa topilmadi</p>
        </div>

        <div v-for="item in filteredDebts" :key="item.id"
          class="minimal-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-(--bg-main)/40 transition-all duration-300 relative group overflow-hidden border-(--border-main)">
          <div class="absolute top-0 left-0 w-1 h-full opacity-0 group-hover:opacity-100 transition-opacity"
            :class="item.isPaid ? 'bg-emerald-500' : 'bg-(--danger)'"></div>

          <div class="flex items-center gap-6 flex-1 min-w-0">
            <div
              class="w-14 h-14 bg-(--bg-main) border border-(--border-main) rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-transform">
              <UserIcon class="w-7 h-7 text-(--text-muted)" />
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-3">
                <h3 class="text-lg font-bold text-(--text-main) tracking-tight uppercase truncate">{{ item.customerName
                  }}</h3>
                <span class="text-[9px] font-bold px-2 py-0.5 rounded-lg border uppercase tracking-wider"
                  :class="item.isPaid ? 'border-emerald-500/20 text-emerald-500 bg-emerald-500/5' : 'border-(--danger)/20 text-(--danger) bg-(--danger)/5'">
                  {{ item.isPaid ? "To'langan" : "To'lanmagan" }}
                </span>
              </div>
              <p v-if="item.description"
                class="text-[10px] font-bold text-(--text-muted) uppercase tracking-widest mt-1.5 truncate max-w-md">
                {{ item.description }}
              </p>
              <p v-else class="text-[10px] font-bold text-(--text-muted)/40 uppercase tracking-widest mt-1.5 italic">
                Tavsif yo'q</p>
            </div>
          </div>

          <div class="flex items-center justify-between md:justify-end gap-10">
            <div class="text-right">
              <p class="text-[10px] font-bold text-(--text-muted) uppercase tracking-widest mb-1.5">Qarz summasi</p>
              <span
                :class="['text-xl font-bold tracking-tight', item.isPaid ? 'text-(--text-muted) line-through opacity-50' : 'text-(--text-main)']">
                {{ formatCurrency(item.amount) }}
              </span>
            </div>

            <div class="flex items-center gap-2">
              <button @click="openPayDialog(item)" v-if="!item.isPaid"
                class="p-3 text-emerald-600 hover:text-white hover:bg-emerald-600 bg-emerald-600/5 border border-emerald-600/20 rounded-xl transition-all shadow-sm"
                title="To'lash">
                <CurrencyDollarIcon class="w-5 h-5" />
              </button>
              <button @click="openEdit(item)"
                class="p-3 text-(--text-muted) hover:text-(--text-main) hover:bg-(--bg-main) bg-(--bg-surface) border border-(--border-main) rounded-xl transition-all shadow-sm">
                <PencilIcon class="w-5 h-5" />
              </button>
              <button @click="handleDelete(item.id)"
                class="p-3 text-(--text-muted) hover:text-(--danger) hover:bg-(--danger)/10 bg-(--bg-surface) border border-(--border-main) rounded-xl transition-all shadow-sm">
                <TrashIcon class="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Modal: Add/Edit -->
    <transition name="modal">
      <div v-if="modalVisible"
        class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
        <div
          class="bg-(--bg-surface) border border-(--border-main) rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-300">
          <div class="px-8 py-6 border-b border-(--border-main) flex justify-between items-center bg-(--bg-main)/30">
            <div>
              <h3 class="text-lg font-bold tracking-tight text-(--text-main)">{{ modalTitle }}</h3>
              <p class="text-[10px] font-bold text-(--text-muted) uppercase tracking-widest mt-0.5">Mijoz va summa
                ma'lumotlari</p>
            </div>
            <button @click="modalVisible = false"
              class="p-2 text-(--text-muted) hover:text-(--text-main) bg-(--bg-surface) border border-(--border-main) rounded-xl transition-colors shadow-sm">
              <XMarkIcon class="w-5 h-5" />
            </button>
          </div>

          <div class="p-8 space-y-6">
            <div>
              <label class="block text-[10px] font-bold text-(--text-muted) mb-2.5 uppercase tracking-widest ml-1">Mijoz
                ismi</label>
              <input v-model="form.customerName" type="text" placeholder="Ism sharifi"
                class="minimal-input w-full font-bold uppercase tracking-tight" />
            </div>
            <div>
              <label
                class="block text-[10px] font-bold text-(--text-muted) mb-2.5 uppercase tracking-widest ml-1">Summa</label>
              <div class="relative group">
                <input v-model="form.amount" type="number" placeholder="0"
                  class="minimal-input w-full font-bold pr-14" />
                <span
                  class="absolute right-5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-(--text-muted) tracking-widest">UZS</span>
              </div>
            </div>
            <div>
              <label
                class="block text-[10px] font-bold text-(--text-muted) mb-2.5 uppercase tracking-widest ml-1">Tavsif
                (ixtiyoriy)</label>
              <textarea v-model="form.description" rows="3" placeholder="Qo'shimcha ma'lumotlar..."
                class="minimal-input w-full font-bold resize-none py-3.5"></textarea>
            </div>

            <div class="flex gap-4 pt-4">
              <button @click="modalVisible = false" class="minimal-button-secondary flex-1 py-4">
                Bekor
              </button>
              <button @click="handleSave" class="minimal-button-primary flex-1 py-4 shadow-lg shadow-(--accent-main)/20"
                :disabled="!form.customerName || !form.amount">
                Saqlash
              </button>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <!-- Modal: Pay -->
    <transition name="modal">
      <div v-if="payModalVisible"
        class="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
        <div
          class="bg-(--bg-surface) border border-(--border-main) rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in duration-300">
          <div class="px-8 py-6 border-b border-(--border-main) flex justify-between items-center bg-(--bg-main)/30">
            <div>
              <h3 class="text-lg font-bold tracking-tight text-(--text-main)">Qarzni yopish</h3>
              <p class="text-[10px] font-bold text-(--text-muted) uppercase tracking-widest mt-0.5">To'lovni tasdiqlang
              </p>
            </div>
            <button @click="payModalVisible = false"
              class="p-2 text-(--text-muted) hover:text-(--text-main) bg-(--bg-surface) border border-(--border-main) rounded-xl transition-colors shadow-sm">
              <XMarkIcon class="w-5 h-5" />
            </button>
          </div>

          <div class="p-8 space-y-8">
            <div class="bg-(--bg-main)/30 p-5 rounded-2xl border border-(--border-main) text-center">
              <p class="text-[10px] font-bold text-(--text-muted) uppercase tracking-widest mb-2">Mijoz</p>
              <p class="text-base font-bold text-(--text-main) uppercase tracking-tight">{{ selectedDebt?.customerName
                }}
              </p>
            </div>

            <div>
              <label
                class="block text-[10px] font-bold text-(--text-muted) mb-2.5 uppercase tracking-widest ml-1">To'lov
                summasi</label>
              <div class="relative group">
                <input v-model="payAmount" type="number"
                  class="minimal-input w-full font-bold text-lg text-emerald-600 border-emerald-500/30 focus:border-emerald-500 bg-emerald-500/5 pr-14" />
                <span
                  class="absolute right-5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-emerald-600/50 tracking-widest">UZS</span>
              </div>
            </div>

            <button @click="handlePay"
              class="w-full py-4.5 bg-emerald-600 text-white rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-emerald-700 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-emerald-600/25">
              To'lovni tasdiqlash
            </button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import {
  MagnifyingGlassIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  XMarkIcon,
  CurrencyDollarIcon,
  UserIcon
} from '@heroicons/vue/24/outline'

import { debtService } from '../services/debt.service'
import { formatCurrency } from '../utils/format'
import { useToast } from '../composables/useToast'

const toast = useToast()

const debts = ref<any[]>([])
const loading = ref(true)
const searchQuery = ref('')
const filter = ref('unpaid')
const filters = [
  { label: 'BARCHASI', value: 'all' },
  { label: "TO'LANMAGAN", value: 'unpaid' },
  { label: "TO'LANGAN", value: 'paid' }
]

const modalVisible = ref(false)
const payModalVisible = ref(false)
const editingDebt = ref<any>(null)
const selectedDebt = ref<any>(null)
const modalTitle = computed(() => editingDebt.value ? "Qarzni tahrirlash" : "Yangi qarz qo'shish")

const payAmount = ref('')
const form = ref({
  customerName: '',
  amount: '',
  description: ''
})

const fetchData = async () => {
  loading.value = true
  try {
    debts.value = await debtService.getDebts()
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchData()
})

const filteredDebts = computed(() => {
  return debts.value.filter(d => {
    const matchesSearch = d.customerName.toLowerCase().includes(searchQuery.value.toLowerCase())
    if (!matchesSearch) return false

    if (filter.value === 'paid') return d.isPaid || d.amount <= 0
    if (filter.value === 'unpaid') return !d.isPaid && d.amount > 0
    return true
  }).sort((a, b) => b.id - a.id)
})

const openAddModal = () => {
  editingDebt.value = null
  form.value = { customerName: '', amount: '', description: '' }
  modalVisible.value = true
}

const openEdit = (debt: any) => {
  editingDebt.value = debt
  form.value = {
    customerName: debt.customerName,
    amount: debt.amount.toString(),
    description: debt.description || ''
  }
  modalVisible.value = true
}

const handleSave = async () => {
  if (!form.value.customerName || !form.value.amount) {
    toast.show("Iltimos, barcha maydonlarni to'ldiring", 'warning')
    return
  }

  try {
    const payload = {
      customerName: form.value.customerName,
      amount: parseFloat(form.value.amount),
      description: form.value.description
    }

    if (editingDebt.value) {
      await debtService.updateDebt(editingDebt.value.id, payload)
      toast.show('Qarz yangilandi', 'success')
    } else {
      await debtService.createDebt(payload)
      toast.show('Qarz qo\'shildi', 'success')
    }
    modalVisible.value = false
    fetchData()
  } catch (error) {
    toast.show('Amaliyotda xatolik yuz berdi', 'error')
  }
}

const handleDelete = async (id: number) => {
  if (confirm("Haqiqatan ham bu qarzni o'chirmoqchimisiz?")) {
    try {
      await debtService.deleteDebt(id)
      toast.show("Qarz o'chirildi", 'info')
      fetchData()
    } catch (error) {
      toast.show("O'chirishda xatolik yuz berdi", 'error')
    }
  }
}

const openPayDialog = (debt: any) => {
  selectedDebt.value = debt
  payAmount.value = debt.amount.toString()
  payModalVisible.value = true
}

const handlePay = async () => {
  if (!selectedDebt.value || !payAmount.value) return

  try {
    await debtService.markAsPaid(selectedDebt.value.id, parseFloat(payAmount.value))
    payModalVisible.value = false
    toast.show("To'lov muvaffaqiyatli amalga oshirildi", 'success')
    fetchData()
  } catch (error) {
    toast.show("To'lovda xatolik yuz berdi", 'error')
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
