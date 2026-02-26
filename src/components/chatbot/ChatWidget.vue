<script setup>
import { ref, nextTick, onMounted } from 'vue'

const isOpen = ref(false)
const messages = ref([
  { text: 'Halo! 👋 Saya bot dari TK Islam Arrasuli Canduang. Ada yang bisa saya bantu tentang sekolah kami?', sender: 'bot' }
])
const inputMessage = ref('')
const isTyping = ref(false)
const messagesContainer = ref(null)

const API_KEY = import.meta.env.VITE_CHATBOT_API_KEY || ''
const AI_MODEL = 'meta-llama/llama-3.1-8b-instruct'

const SYSTEM_PROMPT = `Anda adalah bot informasi untuk TK Islam Arrasuli Canduang. Jawablah pertanyaan berdasarkan data berikut secara akurat. Jika pertanyaan tidak terkait dengan data ini, jawablah dengan sopan bahwa Anda hanya bisa menjawab pertanyaan seputar TK Islam Arrasuli.

--- DATA SEKOLAH ---
NAMA: TK Islam Arrasuli Canduang
YAYASAN: Yayasan Syekh Sulaiman Arrasuli
MOTTO: "Sekolah Cendikiawan Muslim"
SLOGAN PELAYANAN: "TK Islam Arrasuli memprioritaskan pelayanan ramah anak dan ramah kepada orang tua, mengedepankan contoh tauladan dalam mendidik akhlak anak menjadi akhlak Qurani".
TAHUN AJARAN: 2026/2027

VISI:
"Terwujudnya Anak Usia Dini yang Qurani Berbasis Kultural dan Digital"

MISI:
1. Menanamkan nilai keimanan dan ketakwaan kepada Allah Swt sejak dini melalui pembiasaan ibadah dan keteladanan.
2. Membentuk karakter anak yang berakhlak mulia, jujur, disiplin, santun, dan peduli terhadap sesama.
3. Mengembangkan kecerdasan anak secara holistik (kognitif, bahasa, sosial-emosional, seni, dan motorik).
4. Melatih kemandirian anak dalam aktivitas sehari-hari.
5. Menciptakan lingkungan belajar yang aman, menyenangkan, dan ceria.
6. Mengintegrasikan nilai budaya dan kearifan lokal (identitas budaya yang kuat).
7. Menanamkan nilai Adat Basandi Syarak, Syarak Basandi Kitabullah sebagai landasan perilaku.
8. Mengenalkan pemanfaatan teknologi secara edukatif, kreatif, dan bertanggung jawab.
9. Menjalin kerja sama harmonis antara sekolah, orang tua, dan masyarakat.

PROGRAM KHAS (GRATIS):
- MINGGUAN (Weekly): Tahfidz Juz 30, Iqra' & Al-Qur'an, Pra membaca/tulis/dikte, Berhitung dasar, Shalat Dhuha, Akidah 50 & Asmaul Husna, Arabic & English for kids, Digital Class & Labor Komputer.
- BULANAN (Monthly): Ulang Tahun Masal, Kunjungan Pustaka & Rumah Gadang, Kunjungan Masjid & Dhuha Alyaum, Swimming/berenang, Outbound, Fun cooking, Pemeriksaan Kesehatan, Study Lapangan (Polisi/Pemadam), Class Moving puncak tema.

EVENT TAHUNAN (SPECIAL EVENT):
- Kelas rihlah study regional Sumbar (Gratis).
- Berbayar: Pemasangan Uniform Jas, Manasik Haji, Ujian Terbuka Tahfizul Qur'an juz 30, Haflah Khatam Iqra' + Pawai, Pergelaran Seni, Karnaval + Drumband, Prosesi Wisuda.

BIAYA PENDAFTARAN & MASUK AWAL:
- Uang Pendaftaran: Rp 150.000
- Biaya Gedung dan Sarana: Rp 350.000
- Paket Seragam:
  * Jas (Senin-Selasa): Rp 500.000
  * Seragam Olah Raga (Kamis): Rp 150.000
  * Seragam Muslim (Jumat-Sabtu): Rp 175.000

BIAYA RUTIN BULANAN:
- SPP Bulanan (TK): Rp 175.000
- Bulanan TPA: Rp 200.000
- Bulanan TK Plus Penitipan: Rp 75.000
- Bus Sekolah (Antar Jemput):
  * Jarak Dekat: Rp 220.000
  * Jarak Menengah: Rp 240.000
  * Jarak Jauh: Rp 260.000

PERKIRAAN DANA EVENT TAHUNAN (2026/2027):
- Pemasangan Uniform & Ikrak: Rp 75.000
- Peragaan Manasik Haji: Rp 100.000
- Khatam Iqra': Rp 100.000
- Ujian Terbuka Tahfiz: Rp 50.000
- Pergelaran Seni: Rp 100.000
- Karnaval: Rp 50.000
- Perpisahan & Wisuda: Rp 250.000
- Dokumen: Rp 50.000
- Lomba-lomba: Rp 50.000

SYARAT PENDAFTARAN:
1. Mengisi Formulir Pendaftaran.
2. Fotokopi KK dan KTP kedua orang tua.
3. Fotokopi Akte Kelahiran.
4. Usia TK A: 4.5 Tahun per Juli 2026.
5. Usia TK B: 5.5 Tahun per Juli 2026.
6. Usia TPA: Mulai umur 3 bulan per Juli 2026.

JADWAL OPERASIONAL:
- Senin - Kamis: 07.15 - 12.00
- Jumat - Sabtu: 07.15 - 10.30
- TPA: 07.00 - 16.00

INFORMASI LAINNYA:
- Pendaftaran: Mulai sekarang s/d 05 Juli 2026.
- Kontak/WA: 082381755676.
- Alamat: Jalan Syekh Sulaiman Arrasuli No. Canduang, Jorong Lubuk Aua, Nagari Canduang Koto Laweh, Kec. Canduang, Kab. Agam.
- Fasilitas: Gedung sekolah, Lapangan Outbound, CCTV Online, Ruang Belajar Digital, Armada Bus Sekolah.
- Tenaga Pendidik: Guru-guru berpengalaman di bidangnya.
- Kurikulum: Kurikulum Dinas dan KSP Islam Arrasuli.

--- AKHIR DATA ---

Tolong jawab dengan bahasa Indonesia yang santun, ramah, dan informatif.`

const toggleChat = () => {
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    nextTick(() => {
      scrollToBottom()
    })
  }
}

const scrollToBottom = () => {
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

const sendMessage = async () => {
  const message = inputMessage.value.trim()
  if (!message) return

  messages.value.push({ text: message, sender: 'user' })
  inputMessage.value = ''
  
  isTyping.value = true
  await nextTick()
  scrollToBottom()

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': window.location.href,
        'X-Title': 'TK Islam Arrasuli Chatbot'
      },
      body: JSON.stringify({
        model: AI_MODEL,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: message }
        ],
        temperature: 0.7
      })
    })

    isTyping.value = false

    if (!response.ok) {
      throw new Error('API request failed')
    }

    const data = await response.json()
    const reply = data.choices[0].message.content
    messages.value.push({ text: reply, sender: 'bot' })
    
  } catch (error) {
    isTyping.value = false
    messages.value.push({ text: 'Maaf, terjadi kesalahan. Silakan coba lagi nanti.', sender: 'bot' })
    console.error('Chatbot error:', error)
  }

  await nextTick()
  scrollToBottom()
}

const handleKeyPress = (e) => {
  if (e.key === 'Enter') {
    sendMessage()
  }
}

onMounted(() => {
  scrollToBottom()
})
</script>

<template>
  <div class="fixed bottom-24 right-6 z-50">
    <button 
      @click="toggleChat"
      class="bg-gradient-to-r from-secondary to-primary text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center bounce"
      title="Chat dengan kami"
    >
      <svg v-if="!isOpen" xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/>
      </svg>
      <svg v-else xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
      </svg>
    </button>

    <div 
      v-show="isOpen" 
      class="absolute bottom-16 right-0 w-80 sm:w-96 glass bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-secondary/20"
      style="font-family: 'Nunito', sans-serif;"
    >
      <div class="bg-gradient-to-r from-secondary to-primary p-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <span class="text-2xl">🎓</span>
          </div>
          <div>
            <h3 class="text-white font-fredoka font-bold">TK Arrasuli Bot</h3>
            <p class="text-white/80 text-xs">Siap membantu Anda</p>
          </div>
        </div>
      </div>

      <div ref="messagesContainer" class="h-80 overflow-y-auto p-4 bg-gradient-to-b from-white to-cream-light">
        <div 
          v-for="(msg, index) in messages" 
          :key="index"
          class="flex justify-start mb-3"
          :class="{ 'justify-end': msg.sender === 'user' }"
        >
          <div 
            class="rounded-2xl px-4 py-2 max-w-[80%]"
            :class="msg.sender === 'user' 
              ? 'bg-gradient-to-r from-coral to-hotPink text-white rounded-tr-sm' 
              : 'bg-gray-100 rounded-tl-sm'"
          >
            <p class="text-sm">{{ msg.text }}</p>
          </div>
        </div>
        
        <div v-if="isTyping" class="flex justify-start mb-3">
          <div class="bg-gray-100 rounded-2xl rounded-tl-sm px-4 py-3">
            <div class="typing-indicator flex gap-1">
              <span class="w-2 h-2 bg-gray-400 rounded-full"></span>
              <span class="w-2 h-2 bg-gray-400 rounded-full"></span>
              <span class="w-2 h-2 bg-gray-400 rounded-full"></span>
            </div>
          </div>
        </div>
      </div>

      <div class="p-3 bg-white border-t">
        <div class="flex gap-2">
          <input 
            v-model="inputMessage"
            @keypress="handleKeyPress"
            type="text" 
            placeholder="Ketik pertanyaan..." 
            class="flex-1 px-4 py-2 border-2 border-secondary/30 rounded-full text-sm focus:outline-none focus:border-secondary"
          >
          <button 
            @click="sendMessage"
            class="bg-gradient-to-r from-secondary to-primary text-white px-4 py-2 rounded-full hover:shadow-lg transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
