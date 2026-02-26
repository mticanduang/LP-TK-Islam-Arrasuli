<script setup>
import { ref } from 'vue'

const activeTab = ref('mingguan')

const setActiveTab = (tab) => {
  activeTab.value = tab
}

const programMingguan = [
  { icon: '🧡', title: 'Tahfidz Juz 30', category: 'Program Unggulan' },
  { icon: '📖', title: 'Iqra\' & Al-Quran', category: 'Program Unggulan' },
  { icon: '📝', title: 'Pra Membaca/Tulis/Dikte', category: 'Program Unggulan' },
  { icon: '🔢', title: 'Berhitung Dasar', category: 'Program Unggulan' },
  { icon: '🕌', title: 'Shalat Dhuha', category: 'Program Ibadah' },
  { icon: '✨', title: 'Akidah 50 & Asmaul Husna', category: 'Program Akidah' },
  { icon: '🗣️', title: 'Arabic & English for Kids', category: 'Program MEA' },
  { icon: '💻', title: 'Digital Class', category: 'Program Digital' }
]

const programBulanan = [
  { icon: '🎂', title: 'Ulang Tahun Masal' },
  { icon: '🏛️', title: 'Kunjungan Rumah Adat (Rumah Gadang)' },
  { icon: '🕌', title: 'Kunjungan Masjid & Dhuha' },
  { icon: '🏊', title: 'Swimming/Berenang' },
  { icon: '🌲', title: 'Outbound for Kids' },
  { icon: '🍳', title: 'Fun Cooking/Memasak' },
  { icon: '🏥', title: 'Pemeriksaan Kesehatan' },
  { icon: '🚓', title: 'Study Lapangan (Polisi/DAMKAR dll)' },
  { icon: '🎭', title: 'Class Moving Puncak Tema' }
]

const eventTahunan = [
  { icon: '👔', title: 'Pemasangan Uniform Jas', price: 'Berbayar' },
  { icon: '🕋', title: 'Manasik Haji', price: 'Berbayar' },
  { icon: '✈️', title: 'Rihlah Study Regional Sumbar', price: 'Gratis' },
  { icon: '📖', title: 'Ujian Terbuka Tahfiz Juz 30', price: 'Berbayar' },
  { icon: '🎉', title: 'Haflah Khatam Iqra\' + Pawai', price: 'Berbayar' },
  { icon: '🎭', title: 'Pergelaran Seni', price: 'Berbayar' },
  { icon: '🚂', title: 'Karnaval + Drumband', price: 'Berbayar' },
  { icon: '🎓', title: 'Prosesi Wisuda', price: 'Berbayar' }
]
</script>

<template>
  <div class="min-h-screen">
    <!-- Hero Section - Special Design -->
    <section class="pt-24 pb-16 relative overflow-hidden" style="background: linear-gradient(135deg, #fef3f8 0%, #f0f9ff 50%, #fef3f8 100%);">
      <!-- Floating Decorations -->
      <div class="absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full blur-xl opacity-40 animate-pulse"></div>
      <div class="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full blur-xl opacity-40"></div>
      <div class="absolute top-1/3 right-1/4 w-12 h-12 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full blur-lg opacity-30"></div>
      <div class="absolute bottom-1/3 left-1/4 w-8 h-8 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full blur-lg opacity-30"></div>
      
      <!-- Stars -->
      <div class="absolute top-32 right-32 text-4xl opacity-20">⭐</div>
      <div class="absolute bottom-40 left-20 text-3xl opacity-20">🌟</div>
      <div class="absolute top-1/2 left-1/3 text-2xl opacity-20">✨</div>
      
<div class="max-w-4xl mx-auto px-4 relative z-10 text-center">
        <div class="inline-block px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full mb-6 shadow-lg">
          <span class="text-secondary font-bold text-sm">📚 Aktivitas Pembelajaran</span>
        </div>
        
        <h1 class="font-fredoka font-bold text-4xl lg:text-5xl text-primary mb-4">
          Program <span class="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent"> Kegiatan</span>
        </h1>
        
        <p class="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
          Berbagai aktivitas pembelajaran menarik untuk mendukung perkembangan anak usia dini secara optimal
        </p>
      </div>
    </section>

    <!-- Program List Section -->
    <section id="program-list" class="py-16 bg-white">
      <div class="max-w-4xl mx-auto px-4">
        <!-- Tab Buttons - Y2K Style -->
        <div class="flex flex-wrap justify-center gap-3 mb-10">
          <button 
            @click="setActiveTab('mingguan')"
            class="relative px-8 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105"
            :class="activeTab === 'mingguan' 
              ? 'text-white shadow-lg shadow-pink-500/30' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
          >
            <span v-if="activeTab === 'mingguan'" class="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-xl"></span>
            <span class="relative flex items-center gap-2">
              <span>📅</span> Mingguan
            </span>
          </button>
          <button 
            @click="setActiveTab('bulanan')"
            class="relative px-8 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105"
            :class="activeTab === 'bulanan' 
              ? 'text-white shadow-lg shadow-purple-500/30' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
          >
            <span v-if="activeTab === 'bulanan'" class="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 rounded-xl"></span>
            <span class="relative flex items-center gap-2">
              <span>📆</span> Bulanan
            </span>
          </button>
          <button 
            @click="setActiveTab('events')"
            class="relative px-8 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105"
            :class="activeTab === 'events' 
              ? 'text-white shadow-lg shadow-cyan-500/30' 
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
          >
            <span v-if="activeTab === 'events'" class="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-xl"></span>
            <span class="relative flex items-center gap-2">
              <span>🎊</span> Event Tahunan
            </span>
          </button>
        </div>
        
        <!-- Program Mingguan -->
        <div v-show="activeTab === 'mingguan'" class="space-y-4">
          <div v-for="(item, index) in programMingguan" :key="index" 
            class="flex items-center justify-between p-5 bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl border border-pink-100 hover:shadow-lg hover:scale-[1.01] transition-all duration-300"
            :style="{ animationDelay: `${index * 50}ms` }"
          >
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center text-3xl shadow-inner">
                {{ item.icon }}
              </div>
              <div>
                <p class="font-bold text-gray-800 text-lg">{{ item.title }}</p>
                <p class="text-sm text-purple-600 font-medium">{{ item.category }}</p>
              </div>
            </div>
            <span class="px-4 py-2 bg-gradient-to-r from-green-400 to-emerald-500 text-white text-sm font-bold rounded-full shadow-lg">
              Gratis
            </span>
          </div>
        </div>
        
        <!-- Program Bulanan -->
        <div v-show="activeTab === 'bulanan'" class="space-y-4">
          <div v-for="(item, index) in programBulanan" :key="index" 
            class="flex items-center justify-between p-5 bg-gradient-to-r from-purple-50 to-orange-50 rounded-2xl border border-purple-100 hover:shadow-lg hover:scale-[1.01] transition-all duration-300"
          >
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-100 to-orange-100 flex items-center justify-center text-3xl shadow-inner">
                {{ item.icon }}
              </div>
              <p class="font-bold text-gray-800 text-lg">{{ item.title }}</p>
            </div>
            <span class="px-4 py-2 bg-gradient-to-r from-green-400 to-emerald-500 text-white text-sm font-bold rounded-full shadow-lg">
              Gratis
            </span>
          </div>
        </div>
        
        <!-- Event Tahunan -->
        <div v-show="activeTab === 'events'" class="space-y-4">
          <div v-for="(item, index) in eventTahunan" :key="index" 
            class="flex items-center justify-between p-5 rounded-2xl border hover:shadow-lg hover:scale-[1.01] transition-all duration-300"
            :class="item.price === 'Gratis' ? 'bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-100' : 'bg-gradient-to-r from-orange-50 to-amber-50 border-orange-100'"
          >
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-inner"
                :class="item.price === 'Gratis' ? 'bg-gradient-to-br from-cyan-100 to-blue-100' : 'bg-gradient-to-br from-orange-100 to-amber-100'"
              >
                {{ item.icon }}
              </div>
              <p class="font-bold text-gray-800 text-lg">{{ item.title }}</p>
            </div>
            <span v-if="item.price === 'Gratis'" class="px-4 py-2 bg-gradient-to-r from-green-400 to-emerald-500 text-white text-sm font-bold rounded-full shadow-lg">
              Gratis
            </span>
            <span v-else class="px-4 py-2 bg-gradient-to-r from-orange-400 to-amber-500 text-white text-sm font-bold rounded-full shadow-lg">
              Berbayar
            </span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
