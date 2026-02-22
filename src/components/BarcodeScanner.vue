<template>
  <div class="fixed inset-0 bg-black/80 flex flex-col items-center justify-center p-4 z-50">
    <div class="bg-white rounded-2xl overflow-hidden shadow-2xl w-full max-w-md">
      <div class="flex justify-between items-center p-4 border-b border-gray-100 bg-gray-50">
        <h3 class="text-lg font-bold text-gray-900">Kamera orqali skanerlash</h3>
        <button @click="stopScanning" class="text-gray-400 hover:text-red-500 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"
            class="w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div class="relative bg-black w-full" style="aspect-ratio: 4/3;">
        <div v-if="loading" class="absolute inset-0 flex flex-col items-center justify-center text-white z-10">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-white mb-2"></div>
          <p class="text-sm">Kamera yoqilmoqda...</p>
        </div>
        <div v-if="error"
          class="absolute inset-0 flex items-center justify-center text-red-500 bg-black/90 p-4 text-center z-10">
          <p>{{ error }}</p>
        </div>
        <!-- Html5Qrcode needs an empty div with an ID -->
        <div :id="scannerId" class="w-full h-full"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Html5Qrcode } from 'html5-qrcode'

const props = defineProps<{
  isContinuous?: boolean
}>()

const emit = defineEmits<{
  (e: 'scan', decodedText: string): void
  (e: 'close'): void
}>()

const scannerId = 'barcode-scanner-' + Math.random().toString(36).substring(7)
let html5QrCode: Html5Qrcode | null = null
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  html5QrCode = new Html5Qrcode(scannerId)

  try {
    const config = {
      fps: 10,
      qrbox: { width: 250, height: 150 },
      aspectRatio: 4 / 3
    }

    let lastScannedText = ''
    let lastScannedTime = 0

    await html5QrCode.start(
      { facingMode: "environment" }, // Prefer back camera
      config,
      (decodedText) => {
        const now = Date.now()

        // If continuous, implement a cooldown for the SAME barcode
        if (props.isContinuous) {
          if (decodedText === lastScannedText && now - lastScannedTime < 1500) {
            return // Cooldown period for same barcode
          }

          lastScannedText = decodedText
          lastScannedTime = now
          emit('scan', decodedText)

          // Provide a small visual/haptic feedback feel by briefly pausing or just emitting
          // Most implementations use a beep or vibrate here
        } else {
          // Stop scanning after successful read to prevent multiple scans
          if (html5QrCode?.isScanning) {
            emit('scan', decodedText)
            stopScanning()
          }
        }
      },
      (_errorMessage) => {
        // Ignore normal scanning errors (e.g. no barcode seen yet)
      }
    )
    loading.value = false
  } catch (err: any) {
    loading.value = false
    error.value = "Kamerani ochishda xatolik yuz berdi. Iltimos, ruxsat berilganini tekshiring."
    console.error("Camera error:", err)
  }
})

const stopScanning = async () => {
  try {
    if (html5QrCode && html5QrCode.isScanning) {
      await html5QrCode.stop()
    }
    html5QrCode?.clear()
  } catch (e) {
    console.error("Error stopping scanner:", e)
  } finally {
    emit('close')
  }
}

onBeforeUnmount(async () => {
  if (html5QrCode && html5QrCode.isScanning) {
    await html5QrCode.stop().catch(e => console.error(e))
  }
  html5QrCode?.clear()
})
</script>

<style>
/* Clean up the default html5-qrcode link and UI elements */
#reader-container,
[id^="barcode-scanner-"] {
  width: 100% !important;
  height: 100% !important;
}

[id^="barcode-scanner-"] video {
  object-fit: cover !important;
  width: 100% !important;
  height: 100% !important;
}

[id^="barcode-scanner-"]__scan_region {
  height: 100%;
}

[id^="barcode-scanner-"]__dashboard_section_csr {
  display: none !important;
}

[id^="barcode-scanner-"] a {
  display: none !important;
}
</style>
