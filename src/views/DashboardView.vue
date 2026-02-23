<template>
  <div class="space-y-8 min-h-full pb-20 relative transition-colors duration-300">
    <!-- Header Section -->
    <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
      <div>
        <h2 class="text-2xl font-bold text-(--text-main) tracking-tight transition-colors">Bosh sahifa</h2>
        <p class="text-[10px] font-bold text-(--text-muted) mt-1 uppercase tracking-widest leading-none">Do'koningiz
          statistikasi va monitoringi</p>
      </div>

      <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto">
        <!-- Period Selector -->
        <div class="flex bg-(--bg-main) p-1 rounded-xl border border-(--border-main) shadow-sm">
          <button v-for="p in periods" :key="p.value" @click="period = p.value" :class="[
            'px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all',
            period === p.value
              ? 'bg-(--accent-main) text-(--accent-contrast) shadow-lg shadow-(--accent-main)/20'
              : 'text-(--text-muted) hover:text-(--text-main) hover:bg-(--bg-surface)'
          ]">
            {{ p.label }}
          </button>
        </div>

        <button @click="handleExport"
          class="minimal-button-secondary inline-flex items-center justify-center gap-2 h-11 px-6 shadow-sm group">
          <ArrowDownTrayIcon class="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
          <span>Eksport</span>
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

    <template v-else>
      <!-- Stats Row -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div v-for="stat in statsItems" :key="stat.label"
          class="minimal-card p-6 flex flex-col justify-between group hover:border-(--accent-main)/30 transition-all">
          <div class="flex justify-between items-start mb-4">
            <p class="text-[10px] font-bold text-(--text-muted) uppercase tracking-widest">{{ stat.label }}</p>
            <div
              class="p-2 bg-(--bg-main) rounded-xl border border-(--border-main) group-hover:bg-(--accent-main)/5 group-hover:border-(--accent-main)/20 transition-all">
              <component :is="stat.icon" class="w-4 h-4 text-(--text-muted) group-hover:text-(--accent-main)" />
            </div>
          </div>
          <div class="flex items-baseline gap-2">
            <span class="text-2xl font-bold tracking-tight text-(--text-main)">{{ stat.value }}</span>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Chart Section -->
        <div class="minimal-card p-8 lg:col-span-2 border-(--border-main) h-full flex flex-col">
          <div class="flex justify-between items-center mb-10">
            <div>
              <h3 class="text-sm font-bold tracking-tight text-(--text-main)">Sotuvlar grafigi</h3>
              <p class="text-[10px] font-bold text-(--text-muted) uppercase tracking-widest mt-1">Davr bo'yicha tushum
                va foyda</p>
            </div>
            <div class="flex gap-6">
              <div class="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-(--text-muted)">
                <div class="w-2.5 h-2.5 rounded-full bg-(--accent-main) shadow-sm"></div> Tushum
              </div>
              <div class="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-(--text-muted)">
                <div class="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-sm"></div> Foyda
              </div>
            </div>
          </div>
          <div class="flex-1 min-h-[300px]">
            <SalesChart v-if="salesChartData.length > 0" :data="salesChartData" />
            <div v-else
              class="h-full flex flex-col items-center justify-center text-(--text-muted) bg-(--bg-main)/30 rounded-2xl border border-dashed border-(--border-main)">
              <p class="text-xs font-bold uppercase tracking-widest">Ma'lumotlar mavjud emas</p>
            </div>
          </div>
        </div>

        <!-- Inventory Status -->
        <div class="space-y-6">
          <div class="minimal-card h-full flex flex-col">
            <div class="px-8 py-6 border-b border-(--border-main) bg-(--danger)/5">
              <h3 class="text-sm font-bold tracking-tight text-(--danger)">Kam qolganlar</h3>
              <p class="text-[10px] font-bold text-(--danger)/60 uppercase tracking-widest mt-1">Zaxirani to'ldirish
                tavsiya etiladi</p>
            </div>
            <div class="divide-y divide-(--border-main)/50 flex-1">
              <div v-if="lowStockProducts.length === 0"
                class="p-12 text-center text-(--text-muted) text-xs font-bold uppercase tracking-widest h-full flex items-center justify-center">
                Barcha mahsulotlar yetarli
              </div>
              <div v-for="product in lowStockProducts.slice(0, 5)" :key="product.id"
                class="px-8 py-4 flex items-center justify-between group hover:bg-(--bg-main)/40 transition-colors">
                <div class="min-w-0 pr-4">
                  <p class="text-sm font-bold text-(--text-main) truncate">{{ product.name }}</p>
                  <p class="text-[9px] font-bold text-(--text-muted) uppercase tracking-widest mt-0.5">
                    {{ product.category?.name || 'Kategoriyasiz' }}
                  </p>
                </div>
                <span
                  class="text-[10px] font-bold px-2 py-1 bg-(--danger)/10 text-(--danger) border border-(--danger)/20 rounded-lg whitespace-nowrap">
                  {{ product.quantity }} {{ product.unit || 'dona' }}
                </span>
              </div>
            </div>
            <router-link to="/products" v-if="lowStockProducts.length > 5"
              class="px-8 py-4 text-center text-[10px] font-bold uppercase tracking-widest text-(--accent-main) hover:bg-(--accent-main)/5 border-t border-(--border-main) transition-colors">
              Barchasini ko'rish
            </router-link>
          </div>
        </div>
      </div>

      <!-- Tables Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-1 gap-6">
        <!-- Top Products -->
        <div class="minimal-card">
          <div class="px-8 py-6 border-b border-(--border-main) flex justify-between items-center bg-(--bg-main)/30">
            <div>
              <h3 class="text-sm font-bold tracking-tight text-(--text-main)">Mashhur mahsulotlar</h3>
              <p class="text-[10px] font-bold text-(--text-muted) uppercase tracking-widest mt-1">Eng ko'p sotilganlar
                ro'yxati</p>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-(--bg-main)/50 border-b border-(--border-main)">
                  <th class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest w-16">No</th>
                  <th class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest">Mahsulot
                  </th>
                  <th class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest text-right">
                    Sotilgan miqdor</th>
                  <th
                    class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest w-48 text-right">
                    Trend</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-(--border-main)/50">
                <tr v-for="(product, index) in topSelling" :key="product.id"
                  class="hover:bg-(--bg-main)/40 transition-colors group">
                  <td class="px-8 py-5 text-xs font-bold text-(--text-muted)">{{ index + 1 }}</td>
                  <td class="px-8 py-5">
                    <div>
                      <p class="text-sm font-bold text-(--text-main) tracking-tight uppercase">{{ product.name }}</p>
                      <p class="text-[9px] font-bold text-(--text-muted) uppercase tracking-widest mt-1">
                        {{ product.category?.name || 'Kategoriyasiz' }}
                      </p>
                    </div>
                  </td>
                  <td class="px-8 py-5 text-right">
                    <span class="text-sm font-bold text-(--text-main)">{{ product.soldQuantity }} {{ product.unit ||
                      'dona' }}</span>
                  </td>
                  <td class="px-8 py-5">
                    <div class="flex items-center justify-end">
                      <div
                        class="w-32 h-1.5 bg-(--bg-main) rounded-full overflow-hidden border border-(--border-main)/50">
                        <div
                          class="h-full bg-(--accent-main) group-hover:bg-(--accent-main) transition-all duration-500"
                          :style="{ width: Math.min(100, (product.soldQuantity / (topSelling[0]?.soldQuantity || 1)) * 100) + '%' }">
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
            <div v-if="topSelling.length === 0"
              class="p-12 text-center text-(--text-muted) text-xs font-bold uppercase tracking-widest">
              Ma'lumotlar mavjud emas
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, computed } from 'vue'
import {
  WalletIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  CreditCardIcon,
  ArrowDownTrayIcon
} from '@heroicons/vue/24/outline'

import { statisticsService } from '../services/statistics.service'
import { categoryService } from '../services/category.service'
import { productService } from '../services/product.service'
import { formatCurrency } from '../utils/format'
import { useToast } from '../composables/useToast'
import SalesChart from '../components/SalesChart.vue'

const toast = useToast()

const period = ref('month')
const periods = [
  { label: 'BUGUN', value: 'today' },
  { label: 'HAFTA', value: 'week' },
  { label: 'OY', value: 'month' },
  { label: 'YIL', value: 'year' },
]

const stats = ref<any>(null)
const topSelling = ref<any[]>([])
const categories = ref<any[]>([])
const lowStockProducts = ref<any[]>([])
const salesChartData = ref<any[]>([])
const loading = ref(true)

const statsItems = computed(() => [
  { label: 'Jami tushum', value: formatCurrency(stats.value?.totalRevenue), icon: WalletIcon },
  { label: 'Tan narxi', value: formatCurrency(stats.value?.totalExpense), icon: ArrowTrendingDownIcon },
  { label: 'Sof foyda', value: formatCurrency(stats.value?.totalProfit), icon: ArrowTrendingUpIcon },
  { label: 'Qarzlar', value: formatCurrency(stats.value?.totalDebts), icon: CreditCardIcon },
])

const getDateRange = (p: string) => {
  const end = new Date()
  const start = new Date()
  if (p === 'today') start.setHours(0, 0, 0, 0)
  else if (p === 'week') start.setDate(end.getDate() - 7)
  else if (p === 'month') start.setMonth(end.getMonth() - 1)
  else if (p === 'year') start.setFullYear(end.getFullYear() - 1)
  return { startDate: start.toISOString(), endDate: end.toISOString() }
}

const loadData = async () => {
  loading.value = true
  try {
    const { startDate, endDate } = getDateRange(period.value)
    const [dashboardData, topData, categoriesData, allProducts, salesData] = await Promise.all([
      statisticsService.getDashboardStats(startDate, endDate),
      statisticsService.getTopSelling(),
      categoryService.getCategories(),
      productService.getProducts(),
      statisticsService.getSalesStats(startDate, endDate)
    ])

    stats.value = dashboardData
    topSelling.value = topData
    categories.value = categoriesData
    lowStockProducts.value = allProducts
      .filter((p: any) => p.quantity <= 5)
      .sort((a: any, b: any) => a.quantity - b.quantity)

    salesChartData.value = salesData.stats || []
  } catch (error) {
    console.error('Error loading dashboard data:', error)
  } finally {
    loading.value = false
  }
}

const handleExport = async () => {
  try {
    const blob = await statisticsService.exportSales()
    const url = window.URL.createObjectURL(new Blob([blob]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', 'savdolar_hisoboti.xlsx')
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
    toast.show('Hisobot yuklab olindi', 'success')
  } catch (error) {
    console.error('Error exporting data:', error)
    toast.show('Eksport qilishda xatolik yuz berdi', 'error')
  }
}

onMounted(() => {
  loadData()
})

watch(period, () => {
  loadData()
})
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
