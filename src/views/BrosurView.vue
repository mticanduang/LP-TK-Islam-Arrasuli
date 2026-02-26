<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="pt-24 pb-16 overflow-x-hidden" style="background: linear-gradient(135deg, #f2dfd3 0%, #ffffff 50%, #f2dfd3 100%);">
    <div class="max-w-5xl mx-auto px-4">
      <!-- Header -->
      <div class="text-center mb-8">
        <h1 class="font-fredoka font-bold text-3xl lg:text-4xl text-primary mb-4">📄 Brosur TK Islam Arrasuli</h1>
        <p class="text-gray-600 mt-2">Tahun Ajaran 2026/2027</p>
        <div class="w-32 h-1.5 bg-gradient-to-r from-secondary via-primary to-secondary mx-auto rounded-full mt-4"></div>
      </div>

      <!-- PDF Preview -->
      <div class="bg-white rounded-3xl shadow-xl overflow-hidden mb-8">
        <div class="aspect-video w-full">
          <iframe 
            src="https://drive.google.com/file/d/1vqvnNoo525pVgWoo7qzZr8Yvs3Vw3CR3/preview" 
            width="100%" 
            height="100%" 
            allow="autoplay"
            class="border-0"
          ></iframe>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <a 
          href="https://drive.google.com/uc?export=download&id=1vqvnNoo525pVgWoo7qzZr8Yvs3Vw3CR3" 
          target="_blank"
          class="px-8 py-4 bg-gradient-to-r from-secondary to-primary text-white rounded-full font-fredoka font-bold shadow-lg hover:shadow-xl hover:scale-105 transition transform text-center"
        >
          📥 Download Brosur (PDF)
        </a>
        <RouterLink 
          to="/" 
          class="px-8 py-4 bg-white text-secondary border-2 border-secondary rounded-full font-fredoka font-bold hover:bg-secondary/5 transition text-center"
        >
          🏠 Kembali ke Home
        </RouterLink>
      </div>

      <!-- Info -->
      <div class="mt-12 text-center">
        <p class="text-gray-600 mb-4">Ada pertanyaan tentang brosur?</p>
        <a 
          href="https://wa.me/6282381755676?text=Halo+Admin+TK+Islam+Arrasuli+Canduang%2C%0A%0ASaya+ingin+bertanya+tentang+brosur+pendidikan.%0A%0ATerima+kasih." 
          target="_blank"
          class="inline-block px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-full font-fredoka font-bold transition"
        >
          💬 Tanya via WhatsApp
        </a>
      </div>
    </div>
  </div>
</template>
