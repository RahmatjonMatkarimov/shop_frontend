<template>
    <div class="min-h-screen bg-(--bg-main) selection:bg-(--accent-main)/30">
        <!-- Navigation -->
        <nav class="fixed top-0 w-full z-50 bg-(--bg-main)/80 backdrop-blur-xl border-b border-(--border-main)">
            <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <div class="flex items-center space-x-3">
                    <div
                        class="w-10 h-10 bg-(--accent-main) rounded-xl flex items-center justify-center shadow-lg shadow-(--accent-main)/20">
                        <ShoppingCartIcon class="w-6 h-6 text-(--accent-contrast)" />
                    </div>
                    <div class="flex flex-col">
                        <span class="font-bold text-xl tracking-tight text-(--text-main)">Savdo<span
                                class="text-(--accent-main)">Pro</span></span>
                        <span
                            class="text-[9px] font-bold text-(--text-muted) uppercase tracking-widest leading-none">Smart
                            Business</span>
                    </div>
                </div>

                <div class="flex items-center space-x-4">
                    <router-link to="/login"
                        class="text-sm font-bold text-(--text-muted) hover:text-(--text-main) transition-colors px-4 py-2">
                        Kirish
                    </router-link>
                    <router-link to="/register"
                        class="bg-(--accent-main) text-(--accent-contrast) px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-(--accent-main)/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                        Ro'yxatdan o'tish
                    </router-link>
                </div>
            </div>
        </nav>

        <!-- Hero Section -->
        <section class="relative pt-32 pb-20 overflow-hidden">
            <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
                <div
                    class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-(--accent-main)/10 blur-[120px] rounded-full animate-pulse-slow">
                </div>
                <div
                    class="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full animate-pulse-slow">
                </div>
            </div>

            <div class="max-w-7xl mx-auto px-6">
                <div class="text-center max-w-3xl mx-auto space-y-8">
                    <div
                        class="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-(--accent-main)/20 bg-(--accent-main)/5 mb-4 animate-fade-in">
                        <div class="w-1.5 h-1.5 bg-(--accent-main) rounded-full animate-pulse"></div>
                        <span class="text-[10px] font-bold uppercase tracking-widest text-(--accent-main)">Professional
                            Savdo Tizimi</span>
                    </div>

                    <h1
                        class="text-5xl md:text-7xl font-bold tracking-tight text-(--text-main) leading-[1.1] animate-slide-up">
                        Savdolaringizni <span
                            class="bg-linear-to-r from-(--accent-main) to-emerald-500 bg-clip-text text-transparent">Smart</span>
                        Boshqaring
                    </h1>

                    <p
                        class="text-lg text-(--text-muted) max-w-2xl mx-auto leading-relaxed animate-slide-up animation-delay-100">
                        Do'koningizni boshqarish uchun eng mukammal platforma.
                        Moliya, ombor nazorati va sotuv tahlili — hammasi bitta tizimda.
                    </p>

                    <div
                        class="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-slide-up animation-delay-200">
                        <router-link to="/register"
                            class="w-full sm:w-auto px-8 py-4 bg-(--accent-main) text-(--accent-contrast) rounded-2xl font-bold text-lg shadow-xl shadow-(--accent-main)/25 hover:translate-y-[-2px] active:translate-y-0 transition-all">
                            Bepul Sinab Ko'ring
                        </router-link>
                        <a href="#features"
                            class="w-full sm:w-auto px-8 py-4 border border-(--border-main) bg-(--bg-surface) text-(--text-main) rounded-2xl font-bold text-lg hover:border-(--text-muted) transition-all">
                            Imkoniyatlarni Ko'rish
                        </a>
                    </div>
                </div>

                <!-- Dashboard Showcase -->
                <div class="mt-20 relative animate-fade-in animation-delay-300">
                    <div class="absolute inset-0 bg-linear-to-t from-(--bg-main) via-transparent to-transparent z-10">
                    </div>

                    <!-- Decorative Annotations -->
                    <div class="hidden lg:block absolute -left-20 top-20 z-20 animate-slide-up animation-delay-500">
                        <div
                            class="minimal-card p-4 bg-(--bg-surface)/80 backdrop-blur-md border-(--accent-main)/20 max-w-[200px]">
                            <div class="flex items-center gap-2 mb-2">
                                <div class="w-2 h-2 rounded-full bg-emerald-500"></div>
                                <span
                                    class="text-[9px] font-bold uppercase tracking-widest text-emerald-500">Real-vaqt</span>
                            </div>
                            <p class="text-[11px] font-bold text-(--text-main)">Tushum va Foyda</p>
                            <p class="text-[9px] text-(--text-muted) mt-1">Har bir sotuvdan so'ng hisob-kitoblar
                                avtomatik yangilanadi.</p>
                        </div>
                    </div>

                    <div class="hidden lg:block absolute -right-20 bottom-40 z-20 animate-slide-up animation-delay-700">
                        <div
                            class="minimal-card p-4 bg-(--bg-surface)/80 backdrop-blur-md border-rose-500/20 max-w-[200px]">
                            <div class="flex items-center gap-2 mb-2">
                                <div class="w-2 h-2 rounded-full bg-rose-500"></div>
                                <span
                                    class="text-[9px] font-bold uppercase tracking-widest text-rose-500">Ogohlantirish</span>
                            </div>
                            <p class="text-[11px] font-bold text-(--text-main)">Kam Qolgan Mahsulotlar</p>
                            <p class="text-[9px] text-(--text-muted) mt-1">Skladni to'ldirish kerak bo'lganda tizim
                                sizga xabar beradi.</p>
                        </div>
                    </div>

                    <!-- Main Browser Interface Mockup -->
                    <div class="rounded-3xl border border-(--border-main) overflow-hidden shadow-2xl bg-(--bg-surface)">
                        <div
                            class="h-12 border-b border-(--border-main) bg-(--bg-main)/50 flex items-center px-6 justify-between">
                            <div class="flex space-x-2">
                                <div class="w-3 h-3 rounded-full bg-rose-500/40"></div>
                                <div class="w-3 h-3 rounded-full bg-amber-500/40"></div>
                                <div class="w-3 h-3 rounded-full bg-emerald-500/40"></div>
                            </div>
                            <div>
                            </div>
                            <div class="w-12"></div>
                        </div>
                        <div class="p-6 md:p-10 bg-(--bg-main)">
                            <!-- Mock Stats -->
                            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                                <div v-for="stat in ['Tushum', 'Foyda', 'Qarzlar', 'Chiqim']" :key="stat"
                                    class="p-4 rounded-2xl border border-(--border-main) bg-(--bg-surface) space-y-2">
                                    <p class="text-[8px] font-bold text-(--text-muted) uppercase tracking-widest">{{
                                        stat }}</p>
                                    <div class="h-4 w-2/3 bg-(--text-main)/10 rounded animate-pulse"></div>
                                </div>
                            </div>
                            <!-- Mock Charts/Tables -->
                            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                <div
                                    class="lg:col-span-2 h-72 rounded-2xl border border-(--border-main) bg-(--bg-surface)/50 relative overflow-hidden">
                                    <div class="absolute inset-0 p-6">
                                        <div class="h-4 w-32 bg-(--text-main)/10 rounded mb-8"></div>
                                        <div class="flex items-end gap-2 h-40">
                                            <div v-for="i in 12" :key="i" class="flex-1 bg-(--accent-main)/20 rounded-t"
                                                :style="{ height: Math.random() * 100 + '%' }"></div>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    class="h-72 rounded-2xl border border-(--border-main) bg-(--bg-surface)/50 p-6 space-y-4">
                                    <div class="h-4 w-24 bg-rose-500/10 rounded"></div>
                                    <div v-for="i in 4" :key="i"
                                        class="flex items-center justify-between py-2 border-b border-(--border-main)/30">
                                        <div class="h-3 w-20 bg-(--text-main)/5 rounded"></div>
                                        <div class="h-3 w-8 bg-rose-500/5 rounded"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Deep Dive Features -->
        <section id="features" class="py-32 relative">
            <div class="max-w-7xl mx-auto px-6">
                <div class="max-w-2xl mx-auto text-center mb-24">
                    <h2 class="text-3xl md:text-4xl font-bold text-(--text-main) tracking-tight mb-4">Har bir detalgacha
                        o'ylangan</h2>
                    <p class="text-(--text-muted) text-lg">Biznesingizni samarali boshqarish uchun zarur bo'lgan barcha
                        vositalar.</p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    <!-- Feature 1: Finance -->
                    <div class="space-y-6 group">
                        <div
                            class="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500 shadow-xl shadow-emerald-500/5">
                            <ChartBarIcon class="w-7 h-7 text-emerald-500 group-hover:text-white transition-colors" />
                        </div>
                        <div class="space-y-3">
                            <h3 class="text-xl font-bold text-(--text-main)">Moliya va Statistika</h3>
                            <p class="text-(--text-muted) leading-relaxed">
                                Jami tushum, sof foyda va xarajatlarni aniq hisoblab boring.
                                Kunlik, haftalik va oylik hisobotlar orqali biznesingiz o'sishini kuzating.
                            </p>
                        </div>
                    </div>

                    <!-- Feature 2: Stock -->
                    <div class="space-y-6 group">
                        <div
                            class="w-14 h-14 rounded-2xl bg-rose-500/10 flex items-center justify-center group-hover:bg-rose-500 group-hover:text-white transition-all duration-500 shadow-xl shadow-rose-500/5">
                            <ArchiveBoxIcon class="w-7 h-7 text-rose-500 group-hover:text-white transition-colors" />
                        </div>
                        <div class="space-y-3">
                            <h3 class="text-xl font-bold text-(--text-main)">Zaxira Nazorati</h3>
                            <p class="text-(--text-muted) leading-relaxed">
                                Tizim mahsulotlaringiz sonini kuzatib boradi va zaxiralar kamayganda sizni darhol
                                ogohlantiradi.
                                Sklad boshqaruvi endi to'liq nazorat ostida.
                            </p>
                        </div>
                    </div>

                    <!-- Feature 3: Trends -->
                    <div class="space-y-6 group">
                        <div
                            class="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-all duration-500 shadow-xl shadow-amber-500/5">
                            <ArrowTrendingUpIcon
                                class="w-7 h-7 text-amber-500 group-hover:text-white transition-colors" />
                        </div>
                        <div class="space-y-3">
                            <h3 class="text-xl font-bold text-(--text-main)">Ko'p Sotilganlar</h3>
                            <p class="text-(--text-muted) leading-relaxed">
                                Qaysi mahsulotlaringiz eng mashhur ekanligini aniqlang.
                                Sotuv trendlarini tahlil qilish orqali to'g'ri assortimentni shakllantiring.
                            </p>
                        </div>
                    </div>

                    <!-- Feature 4: Multi-shop -->
                    <div class="space-y-6 group">
                        <div
                            class="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-white transition-all duration-500 shadow-xl shadow-indigo-500/5">
                            <BuildingStorefrontIcon
                                class="w-7 h-7 text-indigo-500 group-hover:text-white transition-colors" />
                        </div>
                        <div class="space-y-3">
                            <h3 class="text-xl font-bold text-(--text-main)">Multi-Do'kon Tizimi</h3>
                            <p class="text-(--text-muted) leading-relaxed">
                                Bir emas, bir nechta filialingiz bormi? Ularni bitta admin panelidan boshqaring.
                                Har bir filial bo'yicha alohida statistika va nazorat.
                            </p>
                        </div>
                    </div>

                    <!-- Feature 5: Debt Management -->
                    <div class="space-y-6 group">
                        <div
                            class="w-14 h-14 rounded-2xl bg-sky-500/10 flex items-center justify-center group-hover:bg-sky-500 group-hover:text-white transition-all duration-500 shadow-xl shadow-sky-500/5">
                            <CreditCardIcon class="w-7 h-7 text-sky-500 group-hover:text-white transition-colors" />
                        </div>
                        <div class="space-y-3">
                            <h3 class="text-xl font-bold text-(--text-main)">Qarzlar Boshqaruvi</h3>
                            <p class="text-(--text-muted) leading-relaxed">
                                Mijozlar va yetkazib beruvchilar bilan bo'lgan barcha qarzdorliklar ro'yxatini yuriting.
                                To'lov muddatlarini nazorat qiling va moliyaviy barqarorlikni ta'minlang.
                            </p>
                        </div>
                    </div>

                    <!-- Feature 6: Reports -->
                    <div class="space-y-6 group">
                        <div
                            class="w-14 h-14 rounded-2xl bg-violet-500/10 flex items-center justify-center group-hover:bg-violet-500 group-hover:text-white transition-all duration-500 shadow-xl shadow-violet-500/5">
                            <DocumentArrowDownIcon
                                class="w-7 h-7 text-violet-500 group-hover:text-white transition-colors" />
                        </div>
                        <div class="space-y-3">
                            <h3 class="text-xl font-bold text-(--text-main)">Eksport va Hisobotlar</h3>
                            <p class="text-(--text-muted) leading-relaxed">
                                Barcha ma'lumotlarni Excel fayl ko'rinishida yuklab oling.
                                Professional hisobotlar tayyorlash endi atigi bir necha soniya vaqt oladi.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- FAQ Section -->
        <section id="faq" class="py-32 relative">
            <div class="max-w-4xl mx-auto px-6">
                <div class="text-center mb-16">
                    <h2 class="text-3xl md:text-4xl font-bold text-(--text-main) tracking-tight mb-4">Tez-tez so'raladigan savollar</h2>
                    <p class="text-(--text-muted) text-lg">Savdolaringizni boshqarish bo'yicha eng muhim savollarga javoblar.</p>
                </div>
                
                <div class="space-y-6">
                    <div v-for="(faq, i) in [
                        { q: 'SavdoPro nima?', a: 'SavdoPro — do\'kon va do\'konlar tarmoqlarini boshqarish uchun eng zamonaviy va mukammal onlayn savdo tizimidir. U orqali siz savdolarni, sklad qoldig\'ini, moliyani va qarzdorliklarni bitta joyda boshqarasiz.' },
                        { q: 'Tizimni bepul ishlatib ko\'rsa bo\'ladimi?', a: 'Ha, tizimda ro\'yxatdan o\'tib, uning barcha imkoniyatlaridan bepul foydalanib ko\'rishingiz va o\'zingizga mos ekanligiga ishonch hosil qilishingiz mumkin.' },
                        { q: 'Sklad nazorati bormi?', a: 'Albatta, tizim mahsulotlaringizning sklad qoldig\'ini real vaqt rejimida nazorat qilib turishingizga, qoldiqlarni so\'m yoki dollar ko\'rinishida ko\'rishga imkon beradi.' },
                        { q: 'Internet bo\'lmasa ishlatsa bo\'ladimi?', a: 'SavdoPro onlayn platforma hisoblanadi va ma\'lumotlar xavfsizligi va real-vaqt rejimida ishlash uchun internetga ulanish talab etiladi.' }
                    ]" :key="i" class="p-8 rounded-3xl border border-(--border-main) bg-(--bg-surface)/50 hover:bg-(--bg-surface) transition-colors">
                        <h3 class="text-xl font-bold text-(--text-main) mb-3">{{ faq.q }}</h3>
                        <p class="text-(--text-muted) leading-relaxed">{{ faq.a }}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Call to Action -->
        <section class="py-24 bg-(--bg-surface)/30">
            <div class="max-w-4xl mx-auto px-6">
                <div
                    class="relative p-12 md:p-20 rounded-[40px] bg-(--accent-main) overflow-hidden shadow-2xl shadow-(--accent-main)/20">
                    <div class="absolute inset-0 bg-linear-to-br from-white/10 to-transparent"></div>
                    <div class="absolute -right-20 -bottom-20 w-64 h-64 bg-white/5 rounded-full blur-[80px]"></div>

                    <div class="relative z-10 text-center space-y-8">
                        <h2 class="text-4xl md:text-5xl font-bold text-(--accent-contrast) leading-tight">
                            Biznesingizni yangi bosqichga <br class="hidden md:block" /> olib chiqishga tayyormisiz?
                        </h2>
                        <p class="text-lg text-(--accent-contrast)/80 max-w-xl mx-auto">
                            Hoziroq ro'yxatdan o'ting va tizimning barcha imkoniyatlaridan 100% foydalanishni boshlang.
                        </p>
                        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                            <router-link to="/register"
                                class="w-full sm:w-auto px-10 py-5 bg-white text-(--accent-main) rounded-2xl font-bold text-xl hover:scale-105 transition-all shadow-xl">
                                Bepul Boshlash
                            </router-link>
                            <router-link to="/login"
                                class="w-full sm:w-auto px-10 py-5 border-2 border-white/30 text-white rounded-2xl font-bold text-xl hover:bg-white/10 transition-all">
                                Kirish
                            </router-link>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="py-12 border-t border-(--border-main)">
            <div class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
                <div class="flex items-center space-x-3 grayscale opacity-70">
                    <ShoppingCartIcon class="w-5 h-5" />
                    <span class="font-bold text-sm tracking-tight text-(--text-main)">SavdoPro</span>
                </div>
                <div
                    class="flex items-center space-x-8 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest">
                    <a href="tel:+998919999883" class="hover:text-(--accent-main) transition-colors">Aloqa uchun telefon: +998 91 999 98 83</a>
                </div>
                <p class="text-[10px] font-bold text-(--text-muted) uppercase tracking-widest opacity-60">
                    © 2026 SavdoPro. Barcha huquqlar himoyalangan.
                </p>
            </div>
        </footer>
    </div>
</template>

<script setup lang="ts">
import {
    ShoppingCartIcon,
    ChartBarIcon,
    ArchiveBoxIcon,
    ArrowTrendingUpIcon,
    BuildingStorefrontIcon,
    CreditCardIcon,
    DocumentArrowDownIcon
} from '@heroicons/vue/24/outline'
</script>

<style scoped>
@keyframes slide-up {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes fade-in {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

@keyframes pulse-slow {

    0%,
    100% {
        opacity: 0.3;
        transform: scale(1);
    }

    50% {
        opacity: 0.5;
        transform: scale(1.05);
    }
}

.animate-slide-up {
    animation: slide-up 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
    opacity: 0;
}

.animate-fade-in {
    animation: fade-in 1.2s ease-out forwards;
    opacity: 0;
}

.animate-pulse-slow {
    animation: pulse-slow 8s infinite ease-in-out;
}

.animation-delay-100 {
    animation-delay: 100ms;
}

.animation-delay-200 {
    animation-delay: 200ms;
}

.animation-delay-300 {
    animation-delay: 300ms;
}

.animation-delay-500 {
    animation-delay: 500ms;
}

.animation-delay-700 {
    animation-delay: 700ms;
}
</style>
