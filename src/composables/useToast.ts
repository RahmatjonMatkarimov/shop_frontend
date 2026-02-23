import { reactive } from 'vue'

export type ToastType = 'success' | 'error' | 'info' | 'warning'

export interface Toast {
    id: number
    message: string
    type: ToastType
}

const state = reactive<{ toasts: Toast[] }>({ toasts: [] })
let counter = 0

export const useToast = () => {
    const show = (message: string, type: ToastType = 'info', duration = 3000) => {
        const id = ++counter
        state.toasts.push({ id, message, type })
        setTimeout(() => {
            dismiss(id)
        }, duration)
    }

    const dismiss = (id: number) => {
        const idx = state.toasts.findIndex(t => t.id === id)
        if (idx !== -1) state.toasts.splice(idx, 1)
    }

    return { toasts: state.toasts, show, dismiss }
}
