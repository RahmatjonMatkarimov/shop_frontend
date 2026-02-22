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
                    <h2 class="text-2xl font-bold text-(--text-main) tracking-tight transition-colors">Kam qolganlar
                    </h2>
                    <p class="text-[10px] font-bold text-(--text-muted) mt-1 uppercase tracking-widest leading-none">
                        Zaxirani to'ldirish tavsiya etiladi</p>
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
                        <ArchiveBoxIcon class="w-10 h-10 opacity-20" />
                    </div>
                    <p class="text-sm font-bold uppercase tracking-widest">Kam qolgan mahsulotlar yo'q</p>
                    <p class="text-xs mt-2 opacity-60">Barcha mahsulotlar yetarli miqdorda</p>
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
                                    class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest">
                                    Narxi</th>
                                <th
                                    class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest">
                                    Mavjud</th>
                                <th
                                    class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest text-right">
                                    Amallar</th>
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
                                            <p class="text-sm font-bold text-(--text-main) tracking-tight">{{ item.name
                                                }}</p>
                                            <p
                                                class="text-[10px] font-medium text-(--text-muted) uppercase tracking-wider mt-0.5">
                                                {{ item.category?.name || 'Kategoriyasiz' }}
                                            </p>
                                        </div>
                                    </div>
                                </td>
                                <td class="px-8 py-5 text-sm font-bold text-(--text-main)">{{ formatCurrency(item.price)
                                    }}</td>
                                <td class="px-8 py-5">
                                    <span
                                        class="inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-tight border border-(--danger)/20 text-(--danger) bg-(--danger)/5 animate-pulse">
                                        {{ item.quantity }} {{ item.unit || 'dona' }}
                                    </span>
                                </td>
                                <td class="px-8 py-5 text-right">
                                    <button @click="router.push({ path: '/products', query: { search: item.name } })"
                                        class="p-2 text-(--text-muted) hover:text-(--accent-main) hover:bg-(--accent-main)/5 bg-(--bg-surface) border border-(--border-main) rounded-xl transition-all shadow-sm">
                                        <PencilIcon class="w-4 h-4" />
                                    </button>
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
    PencilIcon
} from '@heroicons/vue/24/outline'

import { productService } from '../services/product.service'
import { formatCurrency } from '../utils/format'

const router = useRouter()
const products = ref<any[]>([])
const loading = ref(true)

const fetchData = async () => {
    loading.value = true
    try {
        const allProducts = await productService.getProducts()
        products.value = allProducts
            .filter((p: any) => p.quantity <= 5)
            .sort((a: any, b: any) => a.quantity - b.quantity)
    } catch (error) {
        console.error('Error loading low stock products:', error)
    } finally {
        loading.value = false
    }
}

onMounted(() => {
    fetchData()
})
</script>
