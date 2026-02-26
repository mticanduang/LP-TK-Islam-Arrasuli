<script setup>
import { ref, computed } from 'vue'

const form = ref({
  namaOrtu: '',
  wa: '',
  namaAnak: '',
  usia: '',
  program: '',
  alamat: '',
  gunakanBus: false,
  jarakBus: 'dekat',
  penitipan: false
})

const activeTab = ref('online')

const programPrices = {
  'TPA': { spp: 200000 },
  'TK A': { spp: 175000 },
  'TK B': { spp: 175000 }
}

const busPrices = {
  'dekat': 220000,
  'menengah': 240000,
  'jauh': 260000
}

const penitipanPrice = 75000

const totalBulanan = computed(() => {
  let total = 0
  if (form.value.program && programPrices[form.value.program]) {
    total += programPrices[form.value.program].spp
  }
  if (form.value.penitipan) {
    total += penitipanPrice
  }
  if (form.value.gunakanBus) {
    total += busPrices[form.value.jarakBus]
  }
  return total
})

const biayaMasuk = 150000 + 350000 + 825000

const formatRupiah = (angka) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(angka)
}

const isFormValid = computed(() => {
  return form.value.namaOrtu.trim() !== '' &&
    form.value.wa.trim() !== '' &&
    form.value.namaAnak.trim() !== '' &&
    form.value.usia.trim() !== '' &&
    form.value.program !== ''
})

const generateWhatsAppLink = () => {
  if (!isFormValid.value) return

  const busText = form.value.gunakanBus ? 
    `\n- Bus Antar Jemput (${form.value.jarakBus}): ${formatRupiah(busPrices[form.value.jarakBus])}` : 
    '\n- Bus Antar Jemput: Tidak'
  
  const penitipanText = form.value.penitipan ? 'Ya' : 'Tidak'
  
  const message = `📝 *Pendaftaran TK Islam Arrasuli*

*Nama Anak:* ${form.value.namaAnak}
*Usia:* ${form.value.usia} tahun
*Program:* ${form.value.program}
*Nama Orang Tua:* ${form.value.namaOrtu}
*No. WhatsApp:* ${form.value.wa}
*Alamat:* ${form.value.alamat}

*Opsi Tambahan:*
- Bus:${busText}
- Penitipan (TK Plus): ${penitipanText}

*Perkiraan Biaya Bulanan:* ${formatRupiah(totalBulanan.value)}

Mohon informasi selanjutnya. Terima kasih.`

  const encodedMessage = encodeURIComponent(message)
  const waNumber = '6282381755676'
  window.open(`https://wa.me/${waNumber}?text=${encodedMessage}`, '_blank')
}
</script>

<template>
  <div class="pt-24 pb-16 overflow-x-hidden" style="background: linear-gradient(135deg, #f2dfd3 0%, #ffffff 50%, #f2dfd3 100%);">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-12">
        <h1 class="font-fredoka font-bold text-3xl lg:text-4xl text-primary mb-4">📝 Pendaftaran</h1>
        <p class="text-gray-600 mt-2">Siap untuk masa depan anak Anda? Daftar sekarang!</p>
        <div class="w-32 h-1.5 bg-gradient-to-r from-secondary via-primary to-secondary mx-auto rounded-full mt-4"></div>
      </div>
      
      <!-- Tab Buttons -->
      <div class="flex flex-wrap justify-center gap-4 mb-8">
        <button 
          @click="activeTab = 'online'"
          class="px-6 py-3 rounded-full font-fredoka font-bold transition"
          :class="activeTab === 'online' 
            ? 'text-white bg-gradient-to-r from-secondary to-primary' 
            : 'text-primary bg-white hover:bg-secondary/10'"
        >
          📱 Daftar Online
        </button>
        <button 
          @click="activeTab = 'offline'"
          class="px-6 py-3 rounded-full font-fredoka font-bold transition"
          :class="activeTab === 'offline' 
            ? 'text-white bg-gradient-to-r from-secondary to-primary' 
            : 'text-primary bg-white hover:bg-secondary/10'"
        >
          🏫 Daftar Offline
        </button>
      </div>
      
      <!-- Tab Contents -->
      <div class="max-w-2xl mx-auto">
        <!-- Tab 1: Daftar Online -->
        <div v-show="activeTab === 'online'" class="glass bg-white p-8 rounded-3xl shadow-xl">
          <div class="text-center mb-8">
            <span class="inline-block px-4 py-2 bg-secondary/10 rounded-full text-secondary font-bold">📅 Sekarang s/d 05 Juli 2026</span>
          </div>
          
          <form @submit.prevent="generateWhatsAppLink" class="space-y-4">
            <div>
              <label class="block text-sm font-bold text-gray-700 mb-2">Nama Orang Tua *</label>
              <input 
                v-model="form.namaOrtu"
                type="text" 
                required 
                class="w-full px-4 py-3 border-2 border-secondary/30 rounded-xl focus:outline-none focus:border-secondary" 
                placeholder="Nama lengkap ayah/ibu"
              />
            </div>
            <div>
              <label class="block text-sm font-bold text-gray-700 mb-2">Nomor WhatsApp *</label>
              <input 
                v-model="form.wa"
                type="tel" 
                required 
                class="w-full px-4 py-3 border-2 border-secondary/30 rounded-xl focus:outline-none focus:border-secondary" 
                placeholder="08xxxxxxxxxx"
              />
            </div>
            <div>
              <label class="block text-sm font-bold text-gray-700 mb-2">Nama Anak *</label>
              <input 
                v-model="form.namaAnak"
                type="text" 
                required 
                class="w-full px-4 py-3 border-2 border-secondary/30 rounded-xl focus:outline-none focus:border-secondary" 
                placeholder="Nama lengkap anak"
              />
            </div>
            <div>
              <label class="block text-sm font-bold text-gray-700 mb-2">Usia Anak *</label>
              <input 
                v-model="form.usia"
                type="text" 
                required 
                class="w-full px-4 py-3 border-2 border-secondary/30 rounded-xl focus:outline-none focus:border-secondary" 
                placeholder="Contoh: 4 tahun"
              />
            </div>
            <div>
              <label class="block text-sm font-bold text-gray-700 mb-2">Program yang Dipilih *</label>
              <select 
                v-model="form.program"
                required 
                class="w-full px-4 py-3 border-2 border-secondary/30 rounded-xl focus:outline-none focus:border-secondary"
              >
                <option value="">Pilih program...</option>
                <option value="TPA">TPA (Usia 3 bulan - 4 tahun)</option>
                <option value="TK A">TK A (Usia 4.5 tahun)</option>
                <option value="TK B">TK B (Usia 5.5 tahun)</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-bold text-gray-700 mb-2">Alamat</label>
              <textarea 
                v-model="form.alamat"
                rows="2"
                class="w-full px-4 py-3 border-2 border-secondary/30 rounded-xl focus:outline-none focus:border-secondary" 
                placeholder="Alamat lengkap"
              ></textarea>
            </div>
            
            <!-- Opsi Tambahan -->
            <div class="p-4 bg-secondary/5 rounded-xl border border-secondary/20 space-y-4">
              <p class="font-semibold text-primary">Opsi Tambahan (Opsional)</p>
              
              <div class="flex items-center gap-3">
                <input 
                  v-model="form.gunakanBus"
                  type="checkbox" 
                  id="bus"
                  class="w-5 h-5 text-secondary rounded focus:ring-secondary"
                />
                <label for="bus" class="text-gray-700">Gunakan Bus Sekolah</label>
              </div>
              
              <div v-if="form.gunakanBus" class="pl-8">
                <select 
                  v-model="form.jarakBus"
                  class="w-full px-4 py-2 border-2 border-secondary/30 rounded-xl focus:outline-none focus:border-secondary"
                >
                  <option value="dekat">Jarak Dekat - {{ formatRupiah(busPrices.dekat) }}</option>
                  <option value="menengah">Jarak Menengah - {{ formatRupiah(busPrices.menengah) }}</option>
                  <option value="jauh">Jarak Jauh - {{ formatRupiah(busPrices.jauh) }}</option>
                </select>
              </div>
              
              <div class="flex items-center gap-3">
                <input 
                  v-model="form.penitipan"
                  type="checkbox" 
                  id="penitipan"
                  class="w-5 h-5 text-secondary rounded focus:ring-secondary"
                />
                <label for="penitipan" class="text-gray-700">TK Plus Penitipan (+{{ formatRupiah(penitipanPrice) }}/bulan)</label>
              </div>
            </div>
            
            <!-- Info Usia -->
            <div class="p-4 bg-secondary/5 rounded-xl border border-secondary/20">
              <p class="text-sm font-semibold text-primary mb-2">📌 Persyaratan Usia per Juli 2026:</p>
              <ul class="text-sm text-gray-600 space-y-1">
                <li>• <strong>TPA:</strong> Mulai umur 3 bulan</li>
                <li>• <strong>TK A:</strong> 4.5 Tahun</li>
                <li>• <strong>TK B:</strong> 5.5 Tahun</li>
              </ul>
            </div>
            
            <!-- Total Biaya -->
            <div class="p-4 bg-gradient-to-r from-secondary/10 to-primary/10 rounded-xl border border-secondary/20">
              <div class="flex justify-between items-center mb-2">
                <span class="text-gray-600">Perkiraan Biaya Masuk:</span>
                <span class="font-fredoka font-bold text-primary">{{ formatRupiah(biayaMasuk) }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-gray-600">Perkiraan Biaya Bulanan:</span>
                <span class="font-fredoka font-bold text-secondary text-lg">{{ formatRupiah(totalBulanan) }}</span>
              </div>
            </div>
            
            <button 
              type="submit"
              :disabled="!isFormValid"
              class="w-full py-4 bg-gradient-to-r from-secondary to-primary text-white rounded-xl font-fredoka font-bold text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] transition transform disabled:opacity-50 disabled:cursor-not-allowed"
            >
              📱 Kirim via WhatsApp
            </button>
          </form>
          
          <div class="mt-6 pt-4 border-t border-gray-100 text-center">
            <p class="text-sm text-gray-500">💬 Atau hubungi kami langsung via WhatsApp: <a href="https://wa.me/6282381755676" class="text-secondary font-bold">0823 8175 5676</a></p>
          </div>
        </div>
        
        <!-- Tab 2: Daftar Offline -->
        <div v-show="activeTab === 'offline'" class="glass bg-white p-8 rounded-3xl shadow-xl">
          <!-- Waktu & Tempat -->
          <div class="mb-8">
            <h3 class="font-fredoka font-bold text-xl text-primary mb-4 flex items-center gap-2">
              📍 Lokasi & Waktu Pendaftaran
            </h3>
            <div class="bg-secondary/5 rounded-2xl p-6 space-y-4">
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <span class="text-xl">🏫</span>
                </div>
                <div>
                  <p class="font-semibold text-primary">Kantor TK Islam Arrasuli</p>
                  <p class="text-gray-600 text-sm">Jalan Syekh Sulaiman Arrasuli, Canduang<br/>Jorong Lubuk Aua, Nagari Canduang Koto Laweh<br/>Kec. Canduang, Kab. Agam</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <span class="text-xl">🕐</span>
                </div>
                <div>
                  <p class="font-semibold text-primary">Jam Buka</p>
                  <p class="text-gray-600 text-sm">Senin - Minggu: 08.00 - 15.00 WIB<br/>Jum'at/Tanggal Merah: Tutup</p>
                </div>
              </div>
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <span class="text-xl">📅</span>
                </div>
                <div>
                  <p class="font-semibold text-primary">Periode Pendaftaran</p>
                  <p class="text-gray-600 text-sm">Sekarang s/d 05 Juli 2026<br/>Tahun Ajaran 2026/2027</p>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Berkas Persyaratan -->
          <div>
            <h3 class="font-fredoka font-bold text-xl text-primary mb-4 flex items-center gap-2">
              📋 Berkas & Persyaratan
            </h3>
            <div class="bg-secondary/5 rounded-2xl p-6">
              <p class="text-gray-600 mb-4">Silakan membawa berkas berikut saat datang ke sekolah:</p>
              <div class="grid md:grid-cols-2 gap-3">
                <div class="flex items-center gap-2 p-3 bg-white rounded-xl">
                  <span class="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <svg class="w-3 h-3 text-secondary" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
                  </span>
                  <span class="text-sm text-gray-700">Fotokoli KK</span>
                </div>
                <div class="flex items-center gap-2 p-3 bg-white rounded-xl">
                  <span class="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <svg class="w-3 h-3 text-secondary" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
                  </span>
                  <span class="text-sm text-gray-700">Fotokoli KTP Orang Tua</span>
                </div>
                <div class="flex items-center gap-2 p-3 bg-white rounded-xl">
                  <span class="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <svg class="w-3 h-3 text-secondary" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
                  </span>
                  <span class="text-sm text-gray-700">Fotokoli Akte Kelahiran</span>
                </div>
                <div class="flex items-center gap-2 p-3 bg-white rounded-xl">
                  <span class="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <svg class="w-3 h-3 text-secondary" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
                  </span>
                  <span class="text-sm text-gray-700">Pas Foto Anak (3x4)</span>
                </div>
                <div class="flex items-center gap-2 p-3 bg-white rounded-xl">
                  <span class="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <svg class="w-3 h-3 text-secondary" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
                  </span>
                  <span class="text-sm text-gray-700">Buku Kuning (imunisasi)</span>
                </div>
                <div class="flex items-center gap-2 p-3 bg-white rounded-xl">
                  <span class="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <svg class="w-3 h-3 text-secondary" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>
                  </span>
                  <span class="text-sm text-gray-700">Baju Muslim (jika ada)</span>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Catatan -->
          <div class="mt-6 p-4 bg-yellow-50 rounded-xl border border-yellow-200">
            <p class="text-sm text-yellow-800"><strong>📌 Catatan:</strong> Orang tua/wali diharapkan hadir langsung bersama anak saat pendaftaran. Untuk informasi lebih lanjut, hubungi nomor WhatsApp: <strong>0823 8175 5676</strong></p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
