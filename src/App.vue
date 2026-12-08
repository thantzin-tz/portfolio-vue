<script setup lang="ts">
import { onMounted, onUnmounted, provide, ref } from 'vue';
import Navbar from './components/Navbar.vue';
import Hero from './components/Hero.vue';
import About from './components/About.vue';
import Projects from './components/Projects.vue';
import Skills from './components/Skills.vue';
import Contact from './components/Contact.vue';
import ChatWidget from './components/ChatWidget.vue';
import BackToTop from './components/BackToTop.vue';
import Footer from './components/Footer.vue';
import CommandPalette from './components/CommandPalette.vue';
import ToastContainer from './components/ToastContainer.vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from './composables/useTheme';
import { useLanguage } from './composables/useLanguage';

gsap.registerPlugin(ScrollTrigger);

const { isDark, toggleTheme } = useTheme();
const { lang, t, toggleLanguage } = useLanguage();

provide('theme', { isDark, toggleTheme });
provide('i18n', { lang, t, toggleLanguage });

const scrollProgress = ref(0);

const updateScrollProgress = () => {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (docHeight <= 0) {
    scrollProgress.value = 0;
    return;
  }
  scrollProgress.value = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
};

const handlePointerMove = (e: PointerEvent) => {
  const target = (e.target as HTMLElement | null)?.closest('.liquid-spotlight') as HTMLElement | null;
  if (!target) return;
  const rect = target.getBoundingClientRect();
  target.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  target.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

onMounted(() => {
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  window.addEventListener('pointermove', handlePointerMove, { passive: true });
  updateScrollProgress();

  gsap.utils.toArray<HTMLElement>('.section-fade').forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        once: true,
      },
    });
  });
});

onUnmounted(() => {
  window.removeEventListener('scroll', updateScrollProgress);
  window.removeEventListener('pointermove', handlePointerMove);
});
</script>

<template>
  <div class="min-h-screen relative selection:bg-slate-900/10 selection:text-slate-900 dark:selection:bg-white/15 dark:selection:text-white">
    <!-- Top Scroll Progress Hairline -->
    <div class="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none">
      <div
        class="h-full bg-slate-900 dark:bg-white/80 transition-[width] duration-75"
        :style="{ width: `${scrollProgress}%` }"
      ></div>
    </div>

    <!-- Clean Formal Architectural Grid Canvas (No Gradients) -->
    <div class="fixed inset-0 z-0 architectural-grid pointer-events-none"></div>

    <div class="relative z-10">
      <Navbar />

      <main>
        <Hero id="home" />
        <About id="about" class="section-fade" />
        <Projects id="projects" class="section-fade" />
        <Skills id="skills" class="section-fade" />
        <Contact id="contact" class="section-fade" />
      </main>

      <Footer />
      <ChatWidget />
      <BackToTop />
      <CommandPalette />
      <ToastContainer />
    </div>
  </div>
</template>
