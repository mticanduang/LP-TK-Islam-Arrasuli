<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header 
    id="navbar" 
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 relative"
    :class="isScrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg' : 'bg-white/85'"
    :style="!isScrolled ? 'backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); box-shadow: 0 2px 20px rgba(52, 29, 8, 0.08);' : ''"
  >
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex items-center justify-between h-22 py-3">
        <div class="flex items-center gap-3">
          <img src="@/assets/img/logo.png" alt="TK Islam Arrasuli" class="w-12 h-12 object-contain rounded-xl shadow-lg" />
          <div>
            <h1 class="font-fredoka font-bold text-lg text-primary">TK Islam Arrasuli</h1>
            <p class="text-xs text-secondary font-bold">TA 2026/2027</p>
          </div>
        </div>
        
        <nav class="hidden lg:flex items-center gap-2">
          <RouterLink 
            to="/" 
            class="relative px-4 py-2 font-bold text-primary hover:text-secondary transition text-sm after:content-[''] after:absolute after:bottom-0 after:left-4 after:right-4 after:h-0.5 after:bg-gradient-to-r after:from-secondary after:to-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
          >
            Beranda
          </RouterLink>
          <a 
            href="/#profil" 
            class="relative px-4 py-2 font-bold text-primary hover:text-secondary transition text-sm after:content-[''] after:absolute after:bottom-0 after:left-4 after:right-4 after:h-0.5 after:bg-gradient-to-r after:from-secondary after:to-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
          >
            Profil
          </a>
          <RouterLink 
            to="/program" 
            class="relative px-4 py-2 font-bold text-primary hover:text-secondary transition text-sm after:content-[''] after:absolute after:bottom-0 after:left-4 after:right-4 after:h-0.5 after:bg-gradient-to-r after:from-secondary after:to-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
          >
            Program
          </RouterLink>
          <a 
            href="/#fasilitas" 
            class="relative px-4 py-2 font-bold text-primary hover:text-secondary transition text-sm after:content-[''] after:absolute after:bottom-0 after:left-4 after:right-4 after:h-0.5 after:bg-gradient-to-r after:from-secondary after:to-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
          >
            Fasilitas
          </a>
          <RouterLink 
            to="/biaya" 
            class="relative px-4 py-2 font-bold text-primary hover:text-secondary transition text-sm after:content-[''] after:absolute after:bottom-0 after:left-4 after:right-4 after:h-0.5 after:bg-gradient-to-r after:from-secondary after:to-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
          >
            Biaya
          </RouterLink>
          <RouterLink 
            to="/brosur" 
            class="relative px-4 py-2 font-bold text-primary hover:text-secondary transition text-sm after:content-[''] after:absolute after:bottom-0 after:left-4 after:right-4 after:h-0.5 after:bg-gradient-to-r after:from-secondary after:to-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
          >
            Brosur
          </RouterLink>
          <RouterLink 
            to="/pendaftaran" 
            class="ml-2 px-6 py-2.5 bg-gradient-to-r from-secondary to-primary text-white rounded-full font-fredoka font-bold shadow-lg hover:shadow-xl hover:scale-105 transition transform text-sm ripple"
          >
            Daftar Sekarang
          </RouterLink>
        </nav>
        
        <button 
          id="mobile-menu-btn" 
          class="lg:hidden p-2 text-secondary"
          @click="toggleMobileMenu"
        >
          <svg v-if="!isMobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>
      
      <div 
        id="mobile-menu" 
        class="lg:hidden bg-white border-t-4 border-secondary absolute w-full left-0 top-full"
        :class="isMobileMenuOpen ? 'block' : 'hidden'"
      >
        <div class="px-3 sm:px-4 py-3 sm:py-4 space-y-1 sm:space-y-2">
          <RouterLink 
            to="/" 
            @click="closeMobileMenu"
            class="block py-3 sm:py-3 px-4 rounded-xl bg-secondary/10 text-secondary font-bold text-center min-h-[44px] flex items-center justify-center"
          >
            Beranda
          </RouterLink>
          <a 
            href="/#profil" 
            @click="closeMobileMenu"
            class="block py-3 sm:py-3 px-4 rounded-xl bg-secondary/10 text-secondary font-bold text-center min-h-[44px] flex items-center justify-center"
          >
            Profil
          </a>
          <RouterLink 
            to="/program" 
            @click="closeMobileMenu"
            class="block py-3 sm:py-3 px-4 rounded-xl bg-secondary/10 text-secondary font-bold text-center min-h-[44px] flex items-center justify-center"
          >
            Program
          </RouterLink>
          <a 
            href="/#fasilitas" 
            @click="closeMobileMenu"
            class="block py-3 sm:py-3 px-4 rounded-xl bg-secondary/10 text-secondary font-bold text-center min-h-[44px] flex items-center justify-center"
          >
            Fasilitas
          </a>
          <RouterLink 
            to="/biaya" 
            @click="closeMobileMenu"
            class="block py-3 sm:py-3 px-4 rounded-xl bg-secondary/10 text-secondary font-bold text-center min-h-[44px] flex items-center justify-center"
          >
            Biaya
          </RouterLink>
          <RouterLink 
            to="/brosur" 
            @click="closeMobileMenu"
            class="block py-3 sm:py-3 px-4 rounded-xl bg-secondary/10 text-secondary font-bold text-center min-h-[44px] flex items-center justify-center"
          >
            Brosur
          </RouterLink>
          <RouterLink 
            to="/pendaftaran" 
            @click="closeMobileMenu"
            class="block py-3 sm:py-3 px-4 rounded-xl bg-gradient-to-r from-secondary to-primary text-white font-bold text-center min-h-[44px] flex items-center justify-center"
          >
            Daftar Sekarang
          </RouterLink>
        </div>
      </div>
    </div>
  </header>
</template>
