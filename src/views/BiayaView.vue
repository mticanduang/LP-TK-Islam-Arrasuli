<script setup>
import { ref, computed } from 'vue'

const selectedProgram = ref('')
const useBus = ref(false)
const usePenitipan = ref(false)
const busDistance = ref('dekat')
const activeAccordion = ref('biaya-masuk')
const showCalculator = ref(false)

const biayaMasuk = {
  pendaftaran: 150000,
  gedung: 350000,
  seragam: {
    jas: 500000,
    olahraga: 150000,
    muslim: 175000
  }
}

const biayaBulanan = {
  spp: {
    'TK': 175000,
    'TPA': 200000
  },
  penitipan: 75000,
  bus: {
    dekat: 220000,
    menengah: 240000,
    jauh: 260000
  }
}

const danaKegiatans = [
  { name: 'Pemasangan Uniform & Ikrar', price: 75000 },
  { name: 'Peragaan Manasik Haji', price: 100000 },
  { name: 'Khatam Iqra\'', price: 100000 },
  { name: 'Ujian Terbuka Tahfizul Qur\'an', price: 50000 },
  { name: 'Pergelaran Seni', price: 100000 },
  { name: 'Karnaval', price: 50000 },
  { name: 'Perpisahan & Wisuda', price: 250000 },
  { name: 'Dokumen', price: 50000 },
  { name: 'Lomba-lomba', price: 50000 }
]

const totalSeragam = computed(() => {
  return biayaMasuk.seragam.jas + biayaMasuk.seragam.olahraga + biayaMasuk.seragam.muslim
})

const totalBiayaMasuk = computed(() => {
  return biayaMasuk.pendaftaran + biayaMasuk.gedung + totalSeragam.value
})

const totalBulanan = computed(() => {
  let total = 0
  
  if (selectedProgram.value === 'TK A' || selectedProgram.value === 'TK B') {
    total += biayaBulanan.spp['TK']
  } else if (selectedProgram.value === 'TPA') {
    total += biayaBulanan.spp['TPA']
  }
  
  if (usePenitipan.value && (selectedProgram.value === 'TK A' || selectedProgram.value === 'TK B')) {
    total += biayaBulanan.penitipan
  }
  
  if (useBus.value) {
    total += biayaBulanan.bus[busDistance.value]
  }
  
  return total
})

const totalDanaKEgiatan = computed(() => {
  return danaKegiatans.reduce((sum, item) => sum + item.price, 0)
})

const formatRupiah = (angka) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(angka)
}

const toggleAccordion = (section) => {
  activeAccordion.value = activeAccordion.value === section ? '' : section
}
</script>

<template>
  <div class="pt-24 pb-16 overflow-x-hidden" style="background-color: #f2dfd3;">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-8 sm:mb-12">
        <h1 class="font-fredoka font-bold text-3xl lg:text-4xl text-primary mb-4">💰 Biaya Pendidikan</h1>
        <p class="text-gray-600 mt-2">Investasi terbaik untuk masa depan anak Anda</p>
        <div class="w-32 h-1.5 bg-gradient-to-r from-secondary via-primary to-secondary mx-auto rounded-full mt-4"></div>
      </div>
      
      <!-- Tombol Buka Kalkulator -->
      <div class="text-center mb-8">
        <button 
          @click="showCalculator = true"
          class="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-secondary to-primary text-white rounded-full font-fredoka font-bold shadow-lg hover:shadow-xl hover:scale-105 transition transform"
        >
          <span class="text-xl">🧮</span> Kalkulator Biaya
        </button>
      </div>

      <!-- Rincian Biaya -->
      <div class="max-w-4xl mx-auto space-y-6">
        <!-- A. Biaya Pendaftaran & Investasi Masuk -->
        <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
          <button 
            @click="toggleAccordion('biaya-masuk')"
            class="accordion-header flex items-center justify-between p-4 sm:p-6 w-full"
          >
            <div class="flex items-center gap-3 sm:gap-4">
              <div class="w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-gradient-to-br from-secondary to-primary flex items-center justify-center flex-shrink-0">
                <span class="text-xl sm:text-2xl">📋</span>
              </div>
              <div class="text-left">
                <h3 class="font-fredoka font-bold text-lg sm:text-xl text-primary">A. Biaya Pendaftaran & Investasi Masuk</h3>
                <p class="text-gray-500 text-sm">Sekali Bayar</p>
              </div>
            </div>
            <svg 
              class="accordion-icon w-6 h-6 text-gray-400 transition-transform duration-300" 
              :class="{ 'rotate-180': activeAccordion === 'biaya-masuk' }"
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
            </svg>
          </button>
          
          <div v-show="activeAccordion === 'biaya-masuk'" class="px-6 pb-6 space-y-3">
            <div class="flex justify-between py-3 border-b">
              <span class="font-semibold">Uang Pendaftaran</span>
              <span class="font-fredoka font-bold text-secondary text-lg">{{ formatRupiah(biayaMasuk.pendaftaran) }}</span>
            </div>
            <div class="flex justify-between py-3 border-b">
              <span class="font-semibold">Biaya Gedung dan Sarana</span>
              <span class="font-fredoka font-bold text-secondary text-lg">{{ formatRupiah(biayaMasuk.gedung) }}</span>
            </div>
            <div class="py-3 border-b">
              <span class="font-semibold">Perlengkapan Seragam</span>
              <div class="mt-3 space-y-2 pl-4">
                <div class="flex justify-between">
                  <span class="text-gray-600">Jas Almamater (Senin - Selasa)</span>
                  <span class="font-medium">{{ formatRupiah(biayaMasuk.seragam.jas) }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600">Seragam Olah Raga (Kamis)</span>
                  <span class="font-medium">{{ formatRupiah(biayaMasuk.seragam.olahraga) }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600">Seragam Muslim (Jumat - Sabtu)</span>
                  <span class="font-medium">{{ formatRupiah(biayaMasuk.seragam.muslim) }}</span>
                </div>
                <div class="flex justify-between font-bold pt-2 border-t border-gray-200 mt-2">
                  <span>Total Seragam</span>
                  <span class="text-secondary">{{ formatRupiah(totalSeragam) }}</span>
                </div>
              </div>
            </div>
            <div class="flex justify-between py-4 bg-secondary/5 -mx-6 px-6 rounded-b-xl">
              <span class="font-fredoka font-bold text-lg">Total Investasi Masuk</span>
              <span class="font-fredoka font-bold text-secondary text-xl">{{ formatRupiah(totalBiayaMasuk) }}</span>
            </div>
          </div>
        </div>
        
        <!-- B. Iuran Bulanan -->
        <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
          <button 
            @click="toggleAccordion('iuran-bulanan')"
            class="accordion-header flex items-center justify-between p-4 sm:p-6 w-full"
          >
            <div class="flex items-center gap-3 sm:gap-4">
              <div class="w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-gradient-to-br from-secondary to-primary flex items-center justify-center flex-shrink-0">
                <span class="text-xl sm:text-2xl">📅</span>
              </div>
              <div class="text-left">
                <h3 class="font-fredoka font-bold text-lg sm:text-xl text-primary">B. Iuran Bulanan</h3>
                <p class="text-gray-500 text-sm">Sesuai Layanan</p>
              </div>
            </div>
            <svg 
              class="accordion-icon w-6 h-6 text-gray-400 transition-transform duration-300" 
              :class="{ 'rotate-180': activeAccordion === 'iuran-bulanan' }"
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
            </svg>
          </button>
          
          <div v-show="activeAccordion === 'iuran-bulanan'" class="px-4 sm:px-6 pb-6">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div class="p-4 bg-secondary/5 rounded-xl">
                <p class="text-sm text-gray-600 mb-1">SPP Bulanan TK</p>
                <p class="font-fredoka font-bold text-secondary text-xl">{{ formatRupiah(biayaBulanan.spp['TK']) }}</p>
              </div>
              <div class="p-4 bg-secondary/5 rounded-xl">
                <p class="text-sm text-gray-600 mb-1">Bulanan TPA</p>
                <p class="font-fredoka font-bold text-secondary text-xl">{{ formatRupiah(biayaBulanan.spp['TPA']) }}</p>
              </div>
              <div class="p-4 bg-secondary/5 rounded-xl">
                <p class="text-sm text-gray-600 mb-1">TK Plus Penitipan</p>
                <p class="font-fredoka font-bold text-secondary text-xl">{{ formatRupiah(biayaBulanan.penitipan) }}</p>
              </div>
            </div>
            <div class="mt-4 pt-4 border-t border-gray-200">
              <p class="font-semibold text-gray-700 mb-3">Bus Sekolah (Opsional)</p>
              <div class="space-y-2 pl-4">
                <div class="flex justify-between">
                  <span class="text-gray-600">Jarak Dekat</span>
                  <span class="font-fredoka font-bold text-secondary">{{ formatRupiah(biayaBulanan.bus.dekat) }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600">Jarak Menengah</span>
                  <span class="font-fredoka font-bold text-secondary">{{ formatRupiah(biayaBulanan.bus.menengah) }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600">Jarak Jauh</span>
                  <span class="font-fredoka font-bold text-secondary">{{ formatRupiah(biayaBulanan.bus.jauh) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- C. Perkiraan Dana Kegiatan -->
        <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
          <button 
            @click="toggleAccordion('dana-keg')"
            class="accordion-header flex items-center justify-between p-4 sm:p-6 w-full"
          >
            <div class="flex items-center gap-3 sm:gap-4">
              <div class="w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-gradient-to-br from-secondary to-primary flex items-center justify-center flex-shrink-0">
                <span class="text-xl sm:text-2xl">🎉</span>
              </div>
              <div class="text-left">
                <h3 class="font-fredoka font-bold text-lg sm:text-xl text-primary">C. Perkiraan Dana Kegiatan</h3>
                <p class="text-gray-500 text-sm">Tahun Pelajaran 2026/2027</p>
              </div>
            </div>
            <svg 
              class="accordion-icon w-6 h-6 text-gray-400 transition-transform duration-300" 
              :class="{ 'rotate-180': activeAccordion === 'dana-keg' }"
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
            </svg>
          </button>
          
          <div v-show="activeAccordion === 'dana-keg'" class="px-4 sm:px-6 pb-6">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div 
                v-for="item in danaKegiatans" 
                :key="item.name"
                class="flex justify-between p-3 bg-gray-50 rounded-lg"
              >
                <span class="text-gray-700">{{ item.name }}</span>
                <span class="font-fredoka font-bold text-secondary">{{ formatRupiah(item.price) }}</span>
              </div>
            </div>
            <div class="flex justify-between py-4 mt-4 bg-secondary/5 -mx-6 px-6 rounded-b-xl">
              <span class="font-fredoka font-bold text-lg">Total Dana Kegiatan</span>
              <span class="font-fredoka font-bold text-secondary text-xl">{{ formatRupiah(totalDanaKEgiatan) }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- CTA -->
      <div class="text-center mt-12">
        <p class="text-gray-600 mb-4">Punya pertanyaan tentang biaya?</p>
        <a 
          href="https://wa.me/6282381755676?text=Halo+Admin+TK+Islam+Arrasuli+Canduang%2C%0A%0ASaya+ingin+bertanya+tentang+biaya+pendidikan.%0A%0ATerima+kasih." 
          target="_blank"
          class="inline-block px-8 py-4 bg-gradient-to-r from-secondary to-primary text-white rounded-full font-fredoka font-bold shadow-lg hover:shadow-xl hover:scale-105 transition transform"
        >
          💬 Tanya via WhatsApp
        </a>
      </div>

      <!-- Modal Kalkulator -->
      <div v-if="showCalculator" class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
        <!-- Overlay -->
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="showCalculator = false"></div>
        
        <!-- Modal Content -->
        <div class="relative bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
          <!-- Header -->
          <div class="flex items-center justify-between p-4 sm:p-6 border-b">
            <h3 class="font-fredoka font-bold text-lg sm:text-xl text-primary">🧮 Kalkulator Biaya</h3>
            <button 
              @click="showCalculator = false"
              class="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition flex-shrink-0"
            >
              <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
          
          <!-- Kalkulator Form -->
          <div class="p-4 sm:p-6 space-y-4">
            <div>
              <label class="block text-sm font-bold text-gray-700 mb-2">Pilih Program</label>
              <select 
                v-model="selectedProgram"
                class="w-full px-4 py-4 border-2 border-secondary/30 rounded-xl focus:outline-none focus:border-secondary text-base bg-white"
              >
                <option value="">Pilih program...</option>
                <option value="TK A">TK A (Usia 4.5 tahun)</option>
                <option value="TK B">TK B (Usia 5.5 tahun)</option>
                <option value="TPA">TPA (Usia 3 bulan - 4 tahun)</option>
              </select>
            </div>
            
            <div class="flex items-center gap-3 min-h-[44px]">
              <input 
                v-model="usePenitipan"
                type="checkbox" 
                id="modal-penitipan"
                class="w-6 h-6 text-secondary rounded focus:ring-secondary flex-shrink-0"
                :disabled="selectedProgram === 'TPA' || selectedProgram === ''"
              />
              <label for="modal-penitipan" class="text-gray-700 cursor-pointer" :class="{ 'opacity-50': selectedProgram === 'TPA' || selectedProgram === '' }">
                TK Plus Penitipan (+{{ formatRupiah(biayaBulanan.penitipan) }}/bulan)
              </label>
            </div>
            
            <div class="flex items-center gap-3 min-h-[44px]">
              <input 
                v-model="useBus"
                type="checkbox" 
                id="modal-bus"
                class="w-6 h-6 text-secondary rounded focus:ring-secondary flex-shrink-0"
              />
              <label for="modal-bus" class="text-gray-700 cursor-pointer">
                Menggunakan Bus Sekolah
              </label>
            </div>
            
            <div v-if="useBus" class="pl-0">
              <select 
                v-model="busDistance"
                class="w-full px-4 py-3 border-2 border-secondary/30 rounded-xl focus:outline-none focus:border-secondary text-base bg-white"
              >
                <option value="dekat">Jarak Dekat - {{ formatRupiah(biayaBulanan.bus.dekat) }}</option>
                <option value="menengah">Jarak Menengah - {{ formatRupiah(biayaBulanan.bus.menengah) }}</option>
                <option value="jauh">Jarak Jauh - {{ formatRupiah(biayaBulanan.bus.jauh) }}</option>
              </select>
            </div>
            
            <!-- Total -->
            <div v-if="selectedProgram" class="mt-6 pt-6 border-t-2 border-secondary/20">
              <div class="bg-gradient-to-r from-secondary/10 to-primary/10 rounded-2xl p-4">
                <div class="text-center">
                  <p class="text-gray-600 mb-1">Perkiraan Total per Bulan</p>
                  <p class="font-fredoka font-bold text-2xl sm:text-3xl text-secondary">{{ formatRupiah(totalBulanan) }}</p>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Footer -->
          <div class="p-4 sm:p-6 pt-0">
            <button 
              @click="showCalculator = false"
              class="w-full py-4 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition min-h-[48px]"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
