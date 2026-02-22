<template>
    <div class="space-y-8 min-h-full pb-20 relative transition-colors duration-300">
        <!-- Header -->
        <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div class="flex items-center">
                <button @click="router.push('/')"
                    class="mr-4 p-2 text-(--text-muted) hover:text-(--accent-main) bg-(--bg-surface) border border-(--border-main) rounded-xl transition-all shadow-sm">
                    <ChevronLeftIcon class="w-5 h-5" />
                </button>
                <div>
                    <h2 class="text-2xl font-bold text-(--text-main) tracking-tight transition-colors">Ko'p sotilganlar
                    </h2>
                    <p class="text-[10px] font-bold text-(--text-muted) mt-1 uppercase tracking-widest leading-none">Eng
                        ko'p sotilgan mahsulotlar ro'yxati</p>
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
                <div v-if="products.length === 0"
                    class="py-32 flex flex-col items-center justify-center text-(--text-muted)">
                    <div class="w-20 h-20 bg-(--bg-main) rounded-full flex items-center justify-center mb-6">
                        <ArrowTrendingUpIcon class="w-10 h-10 opacity-20" />
                    </div>
                    <p class="text-sm font-bold uppercase tracking-widest">Ma'lumotlar mavjud emas</p>
                    <p class="text-xs mt-2 opacity-60">Sotuvlar amalga oshirilgandan so'ng bu yerda ko'rinadi</p>
                </div>

                <div v-else class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-(--bg-main)/50 border-b border-(--border-main)">
                                <th
                                    class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest w-16">
                                    No</th>
                                <th
                                    class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest">
                                    Mahsulot</th>
                                <th
                                    class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest text-right">
                                    Sotilgan miqdor</th>
                                <th
                                    class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest w-64 text-right">
                                    Trend</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-(--border-main)/50">
                            <tr v-for="(item, index) in products" :key="item.id"
                                class="hover:bg-(--bg-main)/40 transition-colors group">
                                <td class="px-8 py-5 text-xs font-bold text-(--text-muted)">{{ index + 1 }}</td>
                                <td class="px-8 py-5">
                                    <div class="flex items-center gap-4">
                                        <div
                                            class="w-10 h-10 rounded-xl bg-(--bg-main) border border-(--border-main) flex items-center justify-center transition-transform group-hover:scale-105">
                                            <ArchiveBoxIcon class="w-5 h-5 text-(--text-muted)"
                                                v-if="item.unit !== 'kg'" />
                                            <ScaleIcon class="w-5 h-5 text-(--text-muted)" v-else />
                                        </div>
                                        <div>
                                            <p class="text-sm font-bold text-(--text-main) tracking-tight uppercase">{{
                                                item.name }}</p>
                                            <p
                                                class="text-[10px] font-medium text-(--text-muted) uppercase tracking-wider mt-0.5">
                                                {{ item.category?.name || 'Kategoriyasiz' }}
                                            </p>
                                        </div>
                                    </div>
                                </td>
                                <td class="px-8 py-5 text-right">
                                    <span class="text-sm font-bold text-(--text-main)">{{ item.soldQuantity }} {{
                                        item.unit || 'dona' }}</span>
                                </td>
                                <td class="px-8 py-5">
                                    <div class="flex items-center justify-end">
                                        <div
                                            class="w-48 h-2 bg-(--bg-main) rounded-full overflow-hidden border border-(--border-main)/50 shadow-inner">
                                            <div class="h-full bg-emerald-500 transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(16,185,129,0.3)]"
                                                :style="{ width: Math.min(100, (item.soldQuantity / (products[0]?.soldQuantity || 1)) * 100) + '%' }">
                                            </div>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </template>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import {
    ChevronLeftIcon,
    ArchiveBoxIcon,
    ScaleIcon,
    ArrowTrendingUpIcon
} from '@heroicons/vue/24/outline'

import { statisticsService } from '../services/statistics.service'

const router = useRouter()
const products = ref<any[]>([])
const loading = ref(true)

const fetchData = async () => {
    loading.value = true
    try {
        const topData = await statisticsService.getTopSelling(20)
        products.value = topData
    } catch (error) {
        console.error('Error loading top selling products:', error)
    } finally {
        loading.value = false
    }
}

onMounted(() => {
    fetchData()
})
</script>
