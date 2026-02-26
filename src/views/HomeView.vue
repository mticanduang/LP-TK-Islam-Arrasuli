<script setup>
import { onMounted } from 'vue'
import { RouterLink } from 'vue-router'

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in')
      }
    })
  }, { threshold: 0.1 })

  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el)
  })
})
</script>

<template>
  <div class="overflow-x-hidden">
    <!-- ==================== -->
    <!-- HERO SECTION        -->
    <!-- ==================== -->
    <section id="beranda" class="pt-24 pb-20 relative overflow-hidden" style="background: linear-gradient(135deg, #f2dfd3 0%, #ffffff 50%, #f2dfd3 100%);">
      <!-- Floating Decorations -->
      <div class="decoration-float text-6xl decoration-1">🎈</div>
      <div class="decoration-float text-5xl decoration-2">⭐</div>
      <div class="decoration-float text-4xl decoration-3">🌈</div>
      <div class="decoration-float text-5xl decoration-4">🎉</div>
      <div class="decoration-float text-4xl floating" style="top: 40%; right: 20%;">🌸</div>
      <div class="decoration-float text-3xl floating-slow" style="bottom: 40%; left: 15%;">🎀</div>
      
      <div class="max-w-7xl mx-auto px-4 relative z-10">
        <div class="flex flex-col lg:flex-row items-center gap-8">
          <div class="flex-1 text-center lg:text-left">
            <div class="inline-block px-4 py-2 bg-secondary/10 rounded-full mb-4 floating">
              <span class="text-secondary font-bold text-sm">🎉 Pendaftaran Dibuka! Sekarang s/d 05 Juli 2026</span>
            </div>
            <h1 class="font-fredoka font-bold text-4xl lg:text-5xl text-gray-800 mb-4">
              TK Islam Arrasuli <span class="text-secondary">Canduang</span>
            </h1>
            <p class="text-2xl text-gray-600 mb-4 font-semibold">"Sekolah Cendikiawan Muslim"</p>
            <p class="text-gray-600 mb-8 leading-relaxed text-lg">
              Menyediakan pendidikan anak usia dini yang mengintegrasikan nilai-nilai Islam, pembentukan karakter, dan pembelajaran modern. Didukung tenaga pendidik berpengalaman dan fasilitas lengkap.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <RouterLink to="/pendaftaran" class="px-8 py-4 bg-gradient-to-r from-secondary to-primary text-white rounded-full font-fredoka font-bold shadow-lg hover:shadow-xl hover:scale-105 transition transform">
                📝 Daftar Sekarang
              </RouterLink>
              <a href="https://drive.google.com/uc?export=download&id=1vqvnNoo525pVgWoo7qzZr8Yvs3Vw3CR3" target="_blank" class="px-8 py-4 bg-white text-secondary border-2 border-secondary rounded-full font-fredoka font-bold hover:bg-secondary/5 transition">
                📥 Download Brosur
              </a>
            </div>
            <div class="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div class="flex items-center gap-3 p-4 bg-white rounded-2xl shadow-md border border-secondary/10 hover:shadow-lg hover:border-secondary/30 transition-all duration-300 group">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary/20 to-primary/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <span class="text-xl">📅</span>
                </div>
                <div>
                  <p class="text-xs text-gray-500 font-medium">Tahun Ajaran</p>
                  <p class="font-fredoka font-bold text-primary">2026/2027</p>
                </div>
              </div>
              <div class="flex items-center gap-3 p-4 bg-white rounded-2xl shadow-md border border-secondary/10 hover:shadow-lg hover:border-secondary/30 transition-all duration-300 group">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary/20 to-primary/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <span class="text-xl">👶</span>
                </div>
                <div>
                  <p class="text-xs text-gray-500 font-medium">Usia Diterima</p>
                  <p class="font-fredoka font-bold text-primary">3 bln - 6 thn</p>
                </div>
              </div>
              <div class="flex items-center gap-3 p-4 bg-white rounded-2xl shadow-md border border-secondary/10 hover:shadow-lg hover:border-secondary/30 transition-all duration-300 group">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary/20 to-primary/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <span class="text-xl">🏫</span>
                </div>
                <div>
                  <p class="text-xs text-gray-500 font-medium">Jenjang</p>
                  <p class="font-fredoka font-bold text-primary">TPA & TK</p>
                </div>
              </div>
            </div>
          </div>
          <div class="flex-1">
            <img src="@/assets/img/2-kids.png" alt="TK Islam Arrasuli" class="w-full max-w-md mx-auto drop-shadow-2xl floating" style="animation-delay: 0.5s;"/>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== -->
    <!-- PROFIL SECTION      -->
    <!-- ==================== -->
    <section id="profil" class="py-16 bg-white relative">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="font-fredoka font-bold text-3xl lg:text-4xl text-primary mb-4">Profil Sekolah</h2>
          <div class="w-32 h-1.5 bg-gradient-to-r from-secondary via-primary to-secondary mx-auto rounded-full"></div>
        </div>
        
        <div class="max-w-7xl mx-auto mb-12">
          <!-- Visi Card -->
          <div class="vision-card group relative bg-white rounded-[2rem] p-10 lg:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:shadow-[0_20px_50px_rgb(0,0,0,0.12)] transition-all duration-500 border border-primary/5">
            <div class="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full blur-2xl"></div>
            <div class="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-tl from-secondary/10 to-primary/10 rounded-full blur-3xl"></div>
            <div class="absolute top-4 right-8 w-16 h-16 border-2 border-secondary/20 rounded-full"></div>
            <div class="absolute bottom-4 left-8 w-10 h-10 border-2 border-primary/20 rounded-full"></div>
            <div class="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-[2rem]">
              <div class="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-secondary/10 to-transparent"></div>
            </div>
            
            <div class="relative z-10 text-center">
              <div class="inline-flex items-center justify-center w-20 h-20 rounded-[1.5rem] bg-gradient-to-br from-secondary to-primary shadow-lg mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                <span class="text-4xl">🌟</span>
              </div>
              
              <div class="inline-block px-6 py-2 bg-gradient-to-r from-secondary/10 to-primary/10 rounded-full mb-6">
                <span class="font-fredoka font-bold text-secondary tracking-wider uppercase text-sm">Visi Utama</span>
              </div>
              
              <h3 class="font-fredoka font-bold text-3xl lg:text-4xl text-primary leading-tight mb-6">
                Terwujudnya Anak Usia Dini<br/>
                <span class="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                  yang Qurani
                </span>
              </h3>
              
              <p class="text-gray-600 text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed mb-6">
                Berbasis Kultural dan Digital
              </p>
              
              <div class="flex items-center justify-center gap-4">
                <div class="w-12 h-0.5 bg-gradient-to-r from-transparent to-secondary"></div>
                <div class="w-2 h-2 rounded-full bg-secondary"></div>
                <div class="w-12 h-0.5 bg-gradient-to-l from-transparent to-secondary"></div>
              </div>
              
              <div class="mt-6 pt-6 border-t border-gray-100">
                <p class="text-secondary font-semibold text-sm">"Membangun generasi Qurani berakhlak mulia"</p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Info Cards -->
        <div class="grid md:grid-cols-3 gap-6">
          <div class="group text-center p-8 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border border-primary/5 hover:-translate-y-2">
            <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary/20 to-primary/10 mb-4 group-hover:scale-110 transition-transform duration-300">
              <span class="text-3xl">🏫</span>
            </div>
            <h4 class="font-fredoka font-bold text-xl text-primary mb-2">Yayasan</h4>
            <p class="text-gray-600">Yayasan Syekh Sulaiman Arrasuli</p>
          </div>
          <div class="group text-center p-8 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border border-primary/5 hover:-translate-y-2">
            <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary/20 to-primary/10 mb-4 group-hover:scale-110 transition-transform duration-300">
              <span class="text-3xl">📖</span>
            </div>
            <h4 class="font-fredoka font-bold text-xl text-primary mb-2">Kurikulum</h4>
            <p class="text-gray-600">Kurikulum Dinas & KSP Islam Arrasuli</p>
          </div>
          <div class="group text-center p-8 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border border-primary/5 hover:-translate-y-2">
            <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary/20 to-primary/10 mb-4 group-hover:scale-110 transition-transform duration-300">
              <span class="text-3xl">👨‍🏫</span>
            </div>
            <h4 class="font-fredoka font-bold text-xl text-primary mb-2">Tenaga Pendidik</h4>
            <p class="text-gray-600">Guru-guru berpengalaman</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== -->
    <!-- KONSEP SEKOLAH    -->
    <!-- ==================== -->
    <section id="konsep" class="py-16 bg-white relative">
      <div class="max-w-7xl mx-auto px-4">
        <!-- Card Utama -->
        <div class="group relative bg-white rounded-[2rem] p-10 lg:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:shadow-[0_20px_50px_rgb(0,0,0,0.12)] transition-all duration-500 border border-primary/5">
          <!-- Decorative Elements -->
          <div class="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full blur-2xl"></div>
          <div class="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-tl from-secondary/10 to-primary/10 rounded-full blur-3xl"></div>
          <div class="absolute top-4 right-8 w-16 h-16 border-2 border-secondary/20 rounded-full"></div>
          <div class="absolute bottom-4 left-8 w-10 h-10 border-2 border-primary/20 rounded-full"></div>
          
          <!-- Header -->
          <div class="relative z-10 text-center mb-8">
            <div class="inline-flex items-center justify-center w-16 h-16 rounded-[1.5rem] bg-gradient-to-br from-secondary to-primary shadow-lg mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
              <span class="text-3xl">🏫</span>
            </div>
            <h2 class="font-fredoka font-bold text-2xl lg:text-3xl text-primary">KONSEP SEKOLAH</h2>
            <div class="w-24 h-1 bg-gradient-to-r from-secondary via-primary to-secondary mx-auto rounded-full mt-4"></div>
          </div>
          
          <!-- Main Concept -->
          <div class="relative z-10 text-center mb-8">
            <p class="font-fredoka font-bold text-3xl lg:text-4xl text-primary mb-4">6 HARI</p>
            <p class="text-gray-600 text-lg leading-relaxed">
              Perpaduan Pendidikan Islam, Behavior Pertumbuhan Karakter Shaleh,<br/>
              Entrepreneurship & Mandiri, Ketauladanan, Kerapian<br/>
              <span class="font-semibold text-secondary">Fun and Student Active Learning</span>
            </p>
          </div>
          
          <!-- Divider -->
          <div class="flex items-center justify-center gap-4 my-8">
            <div class="w-16 h-0.5 bg-gradient-to-r from-transparent to-secondary"></div>
            <div class="w-2 h-2 rounded-full bg-secondary"></div>
            <span class="text-xl">📚</span>
            <div class="w-2 h-2 rounded-full bg-secondary"></div>
            <div class="w-16 h-0.5 bg-gradient-to-l from-transparent to-secondary"></div>
          </div>
          
          <!-- Kurikulum -->
          <div class="text-center mb-8">
            <p class="text-sm text-gray-500 mb-1">Kurikulum</p>
            <p class="font-fredoka font-bold text-lg text-primary">Kurikulum Dinas & KSP Islam Arrasuli</p>
          </div>
          
          <!-- Jadwal Cards -->
          <div class="grid md:grid-cols-3 gap-4">
            <!-- Senin Kamis -->
            <div class="group/item text-center p-6 bg-gradient-to-br from-secondary/5 to-primary/5 rounded-2xl border border-secondary/10 hover:border-secondary/30 hover:shadow-lg transition-all duration-300">
              <div class="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br from-secondary/20 to-primary/10 flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                <span class="text-2xl">📅</span>
              </div>
              <p class="font-fredoka font-bold text-primary mb-1">Senin - Kamis</p>
              <p class="font-fredoka font-bold text-secondary">07.15 - 12.00</p>
            </div>
            
            <!-- Jumat Sábado -->
            <div class="group/item text-center p-6 bg-gradient-to-br from-secondary/5 to-primary/5 rounded-2xl border border-secondary/10 hover:border-secondary/30 hover:shadow-lg transition-all duration-300">
              <div class="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br from-secondary/20 to-primary/10 flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                <span class="text-2xl">🕌</span>
              </div>
              <p class="font-fredoka font-bold text-primary mb-1">Jum'at - Sábado</p>
              <p class="font-fredoka font-bold text-secondary">07.15 - 10.30</p>
            </div>
            
            <!-- TPA -->
            <div class="group/item text-center p-6 bg-gradient-to-br from-secondary/5 to-primary/5 rounded-2xl border border-secondary/10 hover:border-secondary/30 hover:shadow-lg transition-all duration-300">
              <div class="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br from-secondary/20 to-primary/10 flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                <span class="text-2xl">👶</span>
              </div>
              <p class="font-fredoka font-bold text-primary mb-1">TPA</p>
              <p class="font-fredoka font-bold text-secondary">07.00 - 16.00</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== -->
    <!-- FASILITAS SECTION   -->
    <!-- ==================== -->
    <section id="fasilitas" class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="font-fredoka font-bold text-3xl lg:text-4xl text-primary mb-4">🎠 Fasilitas</h2>
          <p class="text-gray-600 mt-2">Fasilitas lengkap untuk mendukung pembelajaran anak</p>
          <div class="w-32 h-1.5 bg-gradient-to-r from-secondary via-primary to-secondary mx-auto rounded-full mt-4"></div>
        </div>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div class="tilt-card bg-gradient-to-br from-secondary/10 to-primary/5 p-8 rounded-3xl border-2 border-secondary/20 card-hover">
            <span class="text-6xl mb-4 block">🚌</span>
            <h4 class="font-fredoka font-bold text-xl text-primary">Bus Sekolah</h4>
            <p class="text-gray-600 mt-2">Armada antar-jemput dengan driver berpengalaman</p>
          </div>
          <div class="tilt-card bg-gradient-to-br from-secondary/10 to-primary/5 p-8 rounded-3xl border-2 border-secondary/20 card-hover">
            <span class="text-6xl mb-4 block">📹</span>
            <h4 class="font-fredoka font-bold text-xl text-primary">CCTV Online</h4>
            <p class="text-gray-600 mt-2">Pengawasan 24/7 untuk keamanan anak</p>
          </div>
          <div class="tilt-card bg-gradient-to-br from-secondary/10 to-primary/5 p-8 rounded-3xl border-2 border-secondary/20 card-hover">
            <span class="text-6xl mb-4 block">💻</span>
            <h4 class="font-fredoka font-bold text-xl text-primary">Lab Komputer</h4>
            <p class="text-gray-600 mt-2">Digital class dengan teknologi modern</p>
          </div>
          <div class="tilt-card bg-gradient-to-br from-secondary/10 to-primary/5 p-8 rounded-3xl border-2 border-secondary/20 card-hover">
            <span class="text-6xl mb-4 block">🏫</span>
            <h4 class="font-fredoka font-bold text-xl text-primary">Gedung Sekolah</h4>
            <p class="text-gray-600 mt-2">Ruang belajar nyaman dan aman</p>
          </div>
          <div class="tilt-card bg-gradient-to-br from-secondary/10 to-primary/5 p-8 rounded-3xl border-2 border-secondary/20 card-hover">
            <span class="text-6xl mb-4 block">🌳</span>
            <h4 class="font-fredoka font-bold text-xl text-primary">Lapangan Outbound</h4>
            <p class="text-gray-600 mt-2">Area bermain dan belajar di luar ruangan</p>
          </div>
          <div class="tilt-card bg-gradient-to-br from-secondary/10 to-primary/5 p-8 rounded-3xl border-2 border-secondary/20 card-hover">
            <span class="text-6xl mb-4 block">📍</span>
            <h4 class="font-fredoka font-bold text-xl text-primary">Lokasi Strategis</h4>
            <p class="text-gray-600 mt-2">Jalan Syekh Sulaiman Arrasuli, Canduang</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== -->
    <!-- CTA SECTION         -->
    <!-- ==================== -->
    <section class="py-16 bg-white">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="font-fredoka font-bold text-2xl lg:text-3xl text-primary mb-4">Siap Membangun Masa Depan Anak?</h2>
        <p class="text-gray-600 text-lg mb-8">
          Daftarkan anak Anda di TK Islam Arrasuli dan wujudkan generasi Qurani yang berakhlak mulia
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4 justify-center mb-6">
          <RouterLink to="/pendaftaran" class="px-8 py-4 bg-gradient-to-r from-secondary to-primary text-white rounded-full font-fredoka font-bold shadow-lg hover:shadow-xl hover:scale-105 transition transform">
            📝 Daftar Sekarang
          </RouterLink>
          <RouterLink to="/biaya" class="px-8 py-4 bg-white text-secondary border-2 border-secondary rounded-full font-fredoka font-bold hover:bg-secondary/5 transition">
            💰 Lihat Biaya
          </RouterLink>
        </div>
        
        <p class="inline-block px-4 py-2 bg-orange-50 rounded-full border border-orange-200">
          <span class="font-semibold text-orange-700">📅 Pendaftaran:</span>
          <span class="font-bold text-primary"> Sekarang s/d 05 Juli 2026</span>
        </p>
      </div>
    </section>

  </div>
</template>
