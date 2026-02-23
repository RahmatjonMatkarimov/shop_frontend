<template>
  <div class="space-y-8 min-h-full pb-20 relative transition-colors duration-300">
    <div class="flex justify-between items-center">
      <div>
        <h2 class="text-2xl font-bold text-(--text-main) tracking-tight transition-colors">Do'konlar</h2>
        <p class="text-[10px] font-bold text-(--text-muted) mt-1 uppercase tracking-widest leading-none">Tizim
          boshqaruvi va nazorat</p>
      </div>
      <button @click="openAddModal"
        class="minimal-button-primary inline-flex items-center shadow-lg shadow-(--accent-main)/20">
        <PlusIcon class="w-4.5 h-4.5 mr-2" />
        Yangi Do'kon
      </button>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="flex justify-center items-center py-24">
      <div class="relative w-12 h-12">
        <div class="absolute inset-0 border-4 border-(--accent-main)/10 rounded-full"></div>
        <div class="absolute inset-0 border-4 border-t-(--accent-main) rounded-full animate-spin"></div>
      </div>
    </div>

    <!-- Shops List -->
    <template v-else>
      <div class="minimal-card overflow-hidden">
        <div v-if="shops.length === 0" class="py-32 flex flex-col items-center justify-center text-(--text-muted)">
          <div class="w-20 h-20 bg-(--bg-main) rounded-full flex items-center justify-center mb-6">
            <ArchiveBoxIcon class="w-10 h-10 opacity-20" />
          </div>
          <p class="text-sm font-bold uppercase tracking-widest">Do'konlar mavjud emas</p>
        </div>

        <div v-else class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-(--bg-main)/50 border-b border-(--border-main)">
                <th class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest w-16">No</th>
                <th class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest">Do'kon/Filial
                </th>
                <th class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest">Administrator
                </th>
                <th class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest">Email / Login
                </th>
                <th class="px-8 py-4 text-[10px] font-bold text-(--text-muted) uppercase tracking-widest text-right">
                  Amallar</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-(--border-main)/50">
              <tr v-for="(shop, index) in shops" :key="shop.id" class="hover:bg-(--bg-main)/40 transition-colors group">
                <td class="px-8 py-5 text-xs font-bold text-(--text-muted)">{{ index + 1 }}</td>
                <td class="px-8 py-5">
                  <div class="flex flex-col">
                    <p class="text-sm font-bold text-(--text-main) tracking-tight">{{ shop.shopName }}</p>
                    <div class="flex items-center gap-1.5 mt-1">
                      <span
                        class="inline-block px-2 py-0.5 text-[8px] font-bold uppercase tracking-tighter rounded-md border"
                        :class="shop.role === 'ADMIN' ? 'bg-purple-500/10 text-purple-600 border-purple-500/20' : 'bg-(--accent-main)/5 text-(--accent-main) border-(--accent-main)/15'">
                        {{ shop.role }}
                      </span>
                    </div>
                  </div>
                </td>
                <td class="px-8 py-5 text-sm font-semibold text-(--text-main)">{{ shop.name }}</td>
                <td class="px-8 py-5 text-xs font-medium text-(--text-muted) lowercase">{{ shop.email }}</td>
                <td class="px-8 py-5">
                  <div
                    class="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                    <button @click="openEditModal(shop)"
                      class="p-2 text-(--text-muted) hover:text-(--accent-main) hover:bg-(--accent-main)/5 bg-(--bg-surface) border border-(--border-main) rounded-xl transition-all shadow-sm">
                      <PencilIcon class="w-4 h-4" />
                    </button>
                    <button @click="handleDelete(shop.id)"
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

    <!-- Shop Form Modal -->
    <transition name="modal">
      <div v-if="modalVisible"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
        <div
          class="bg-(--bg-surface) border border-(--border-main) rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in duration-300">
          <div class="px-8 py-6 border-b border-(--border-main) flex justify-between items-center bg-(--bg-main)/30">
            <div>
              <h3 class="text-lg font-bold tracking-tight text-(--text-main)">{{ editId ? "Tahrirlash" : "Yangi do'kon"
                }}
              </h3>
              <p class="text-[10px] font-bold text-(--text-muted) uppercase tracking-widest mt-0.5">Ma'lumotlarni
                kiriting
              </p>
            </div>
            <button @click="modalVisible = false"
              class="p-2 text-(--text-muted) hover:text-(--text-main) bg-(--bg-surface) border border-(--border-main) rounded-xl transition-colors shadow-sm">
              <XMarkIcon class="w-5 h-5" />
            </button>
          </div>

          <form @submit.prevent="handleSave" class="p-8 space-y-5">
            <div>
              <label
                class="block text-[10px] font-bold text-(--text-muted) mb-2.5 uppercase tracking-widest ml-1">Do'kon
                nomi</label>
              <input v-model="form.shopName" type="text" required class="minimal-input w-full font-bold px-5 py-3.5"
                placeholder="Masalan: SavdoPro #1" />
            </div>
            <div>
              <label class="block text-[10px] font-bold text-(--text-muted) mb-2.5 uppercase tracking-widest ml-1">Admin
                ismi</label>
              <input v-model="form.name" type="text" required class="minimal-input w-full font-semibold px-5 py-3.5"
                placeholder="Ism sharif" />
            </div>
            <div>
              <label class="block text-[10px] font-bold text-(--text-muted) mb-2.5 uppercase tracking-widest ml-1">Email
                /
                Username</label>
              <input v-model="form.email" type="text" required class="minimal-input w-full font-medium px-5 py-3.5"
                placeholder="admin@example.com" />
            </div>
            <div v-if="!editId">
              <label
                class="block text-[10px] font-bold text-(--text-muted) mb-2.5 uppercase tracking-widest ml-1">Parol</label>
              <input v-model="form.password" type="password" required
                class="minimal-input w-full font-bold px-5 py-3.5 tracking-widest" placeholder="••••••••" />
            </div>
            <div>
              <label
                class="block text-[10px] font-bold text-(--text-muted) mb-2.5 uppercase tracking-widest ml-1">Roli</label>
              <div class="relative">
                <select v-model="form.role" class="minimal-input w-full font-bold px-5 py-3.5 appearance-none">
                  <option value="USER">USER (Do'kon)</option>
                  <option value="ADMIN">ADMIN (Tizim)</option>
                </select>
                <div class="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                  <ChevronLeftIcon class="w-4 h-4 text-(--text-muted) -rotate-90" />
                </div>
              </div>
            </div>

            <div class="pt-6 flex gap-4">
              <button type="button" @click="modalVisible = false" class="minimal-button-secondary flex-1 py-4">
                Bekor
              </button>
              <button type="submit" class="minimal-button-primary flex-1 py-4 shadow-lg shadow-(--accent-main)/20">
                Saqlash
              </button>
            </div>
          </form>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { PlusIcon, XMarkIcon, PencilIcon, TrashIcon, ArchiveBoxIcon, ChevronLeftIcon } from '@heroicons/vue/24/outline'
import { adminService } from '../services/admin.service'
import { useToast } from '../composables/useToast'

const toast = useToast()

const shops = ref<any[]>([])
const loading = ref(true)
const modalVisible = ref(false)
const editId = ref<number | null>(null)

const form = ref({
  name: '',
  shopName: '',
  email: '',
  password: '',
  role: 'USER'
})

const fetchShops = async () => {
  loading.value = true
  try {
    shops.value = await adminService.getShops()
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

const openAddModal = () => {
  editId.value = null
  form.value = {
    name: '',
    shopName: '',
    email: '',
    password: '',
    role: 'USER'
  }
  modalVisible.value = true
}

const openEditModal = (shop: any) => {
  editId.value = shop.id
  form.value = {
    name: shop.name || '',
    shopName: shop.shopName || '',
    email: shop.email,
    password: '',
    role: shop.role
  }
  modalVisible.value = true
}

const handleSave = async () => {
  try {
    if (editId.value) {
      const { password, ...updateData } = form.value
      await adminService.updateShop(editId.value, updateData)
      toast.show('Do\'kon yangilandi', 'success')
    } else {
      await adminService.createShop(form.value)
      toast.show('Do\'kon qo\'shildi', 'success')
    }
    modalVisible.value = false
    fetchShops()
  } catch (error) {
    toast.show('Saqlashda xatolik yuz berdi', 'error')
  }
}

const handleDelete = async (id: number) => {
  if (confirm('Rostdan ham bu do\'konni o\'chirmoqchimisiz?')) {
    try {
      await adminService.deleteShop(id)
      toast.show('Do\'kon o\'chirildi', 'info')
      fetchShops()
    } catch (error) {
      toast.show('O\'chirishda xatolik yuz berdi', 'error')
    }
  }
}

onMounted(fetchShops)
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
