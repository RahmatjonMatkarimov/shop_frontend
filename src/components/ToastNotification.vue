<template>
    <teleport to="body">
        <div class="fixed top-6 right-6 z-9999 flex flex-col gap-3 pointer-events-none">
            <transition-group name="toast">
                <div v-for="toast in toasts" :key="toast.id"
                    class="pointer-events-auto flex items-start gap-3 px-5 py-4 rounded-2xl shadow-2xl border min-w-[280px] max-w-[360px] backdrop-blur-md cursor-pointer select-none"
                    :class="toastClasses(toast.type)" @click="dismiss(toast.id)">
                    <div class="shrink-0 mt-0.5">
                        <CheckCircleIcon v-if="toast.type === 'success'" class="w-5 h-5" />
                        <XCircleIcon v-else-if="toast.type === 'error'" class="w-5 h-5" />
                        <ExclamationTriangleIcon v-else-if="toast.type === 'warning'" class="w-5 h-5" />
                        <InformationCircleIcon v-else class="w-5 h-5" />
                    </div>
                    <p class="text-sm font-semibold leading-snug flex-1">{{ toast.message }}</p>
                    <XMarkIcon class="w-4 h-4 shrink-0 opacity-50 hover:opacity-100 transition-opacity mt-0.5" />
                </div>
            </transition-group>
        </div>
    </teleport>
</template>

<script setup lang="ts">
import {
    CheckCircleIcon,
    XCircleIcon,
    ExclamationTriangleIcon,
    InformationCircleIcon,
    XMarkIcon
} from '@heroicons/vue/24/solid'
import { useToast, type ToastType } from '../composables/useToast'

const { toasts, dismiss } = useToast()

const toastClasses = (type: ToastType) => {
    switch (type) {
        case 'success':
            return 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
            case 'error':
            return 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400'
        case 'warning':
            return 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400'
        default:
            return 'bg-sky-500/10 border-sky-500/30 text-sky-600 dark:text-sky-400'
    }
}
</script>

<style scoped>
.toast-enter-active {
    transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.toast-leave-active {
    transition: all 0.25s cubic-bezier(0.4, 0, 1, 1);
}

.toast-enter-from {
    opacity: 0;
    transform: translateX(60px) scale(0.95);
}

.toast-leave-to {
    opacity: 0;
    transform: translateX(60px) scale(0.9);
}
</style>
