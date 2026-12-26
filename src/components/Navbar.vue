<script setup lang="ts">
import { ref, onMounted, onUnmounted, inject } from 'vue';
import { Menu, X, Github, Linkedin, Sun, Moon, Globe, Search } from 'lucide-vue-next';
import { useCommandPalette } from '../composables/useCommandPalette';
import VisitorCounter from './VisitorCounter.vue';

const { isDark, toggleTheme } = inject('theme') as any;
const { lang, t, toggleLanguage } = inject('i18n') as any;
const { openPalette } = useCommandPalette();

const props = defineProps<{ productsPage?: boolean }>();
const activeSection = ref(props.productsPage ? 'products' : 'home');
const isMobileMenuOpen = ref(false);

const navLinks = [
  { id: 'home', name: 'nav.home', href: '#home' },
  { id: 'about', name: 'nav.about', href: '#about' },
  { id: 'projects', name: 'nav.projects', href: '#projects' },
  { id: 'skills', name: 'nav.skills', href: '#skills' },
  { id: 'contact', name: 'nav.contact', href: '#contact' },
  { id: 'products', name: 'nav.products', href: '/products' },
].map(link => ({
  ...link,
  href: props.productsPage && link.href.startsWith('#') ? '/' + link.href : link.href,
}));

let observer: IntersectionObserver | null = null;

onMounted(() => {
  if (props.productsPage) return;
  const sections = navLinks
    .map((l) => document.getElementById(l.id))
    .filter(Boolean) as HTMLElement[];

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeSection.value = entry.target.id;
        }
      }
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
  );

  sections.forEach((sec) => observer?.observe(sec));
});

onUnmounted(() => {
  observer?.disconnect();
});

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false;
};
</script>

<template>
  <header class="fixed top-3 inset-x-0 z-50 w-full max-w-full pointer-events-none">
    <div class="page-container grid grid-cols-[minmax(0,1fr)_auto] items-center">
      <nav class="@container min-w-0 w-full pointer-events-auto liquid-nav rounded-2xl px-3.5 sm:px-4 h-13 box-border flex items-center justify-between gap-2">
      <!-- Brand -->
      <a href="/#home" class="group flex items-center gap-2.5 shrink-0 min-w-0">
        <div class="w-8 h-8 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-950 flex items-center justify-center font-display font-bold text-xs tracking-wider transition-transform duration-200 group-hover:scale-105">
          TZL
        </div>
        <span class="hidden sm:inline md:@max-[59rem]:hidden font-display font-semibold text-sm tracking-tight text-primary">
          Thant Zin Lin
        </span>
      </a>

      <!-- Desktop Navigation Pills -->
      <div class="hidden md:flex items-center gap-1 bg-slate-900/[0.03] dark:bg-white/[0.03] p-1 rounded-xl border border-slate-900/[0.05] dark:border-white/[0.06]">
        <a
          v-for="link in navLinks"
          :key="link.name"
          :href="link.href"
          :aria-current="link.id === activeSection ? 'location' : undefined"
          class="shrink-0 whitespace-nowrap px-3 @max-[59rem]:px-1.5 @max-[46rem]:px-0.5 py-1 rounded-lg text-[13px] font-medium transition"
          :class="
            activeSection === link.id
              ? 'bg-white/45 dark:bg-white/10 text-primary shadow-xs backdrop-blur-sm'
              : 'text-secondary hover:text-primary'
          "
        >
          {{ t(link.name) }}
        </a>
      </div>

      <!-- Keep the palette slot on Products so the navigation links stay in place. -->
      <div class="hidden md:flex items-center gap-1.5 @max-[46rem]:gap-0">
        <button
          :class="{ invisible: productsPage }"
          :disabled="productsPage"
          @click="openPalette"
          class="px-2.5 py-1.5 rounded-xl bg-slate-900/[0.04] dark:bg-white/[0.05] hover:bg-slate-900/[0.08] dark:hover:bg-white/[0.1] border border-slate-900/[0.06] dark:border-white/[0.08] text-secondary hover:text-primary transition-colors flex items-center gap-2 text-xs cursor-pointer"
          title="Command Palette (⌘K)"
        >
          <Search :size="13" />
          <span class="@max-[46rem]:hidden font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/40 dark:bg-white/10 text-muted">⌘K</span>
        </button>

        <button
          @click="toggleLanguage"
          class="px-2.5 py-1.5 rounded-xl text-secondary hover:text-primary hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.06] transition-colors flex items-center gap-1.5 text-xs font-mono font-medium cursor-pointer"
          title="Switch Language"
        >
          <Globe :size="14" />
          {{ lang === 'en' ? 'EN' : 'JP' }}
        </button>

        <button
          @click="toggleTheme"
          class="p-2 rounded-xl text-secondary hover:text-primary hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
        >
          <Sun v-if="isDark" :size="15" />
          <Moon v-else :size="15" />
        </button>

        <a
          href="https://github.com/thantzin-tz"
          target="_blank"
          rel="noopener noreferrer"
          class="p-2 rounded-xl text-secondary hover:text-primary hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.06] transition-colors"
          aria-label="GitHub"
        >
          <Github :size="15" />
        </a>
        <a
          href="https://www.linkedin.com/in/thant-zin-lin/"
          target="_blank"
          rel="noopener noreferrer"
          class="p-2 rounded-xl text-secondary hover:text-primary hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.06] transition-colors"
          aria-label="LinkedIn"
        >
          <Linkedin :size="15" />
        </a>
      </div>

      <!-- Mobile Controls -->
      <div class="flex items-center gap-1 shrink-0 md:hidden @max-[14rem]:gap-0 @max-[14rem]:[&>button]:px-1.5">
        <button
          :class="{ invisible: productsPage }"
          :disabled="productsPage"
          @click="openPalette"
          class="p-2 rounded-xl text-secondary hover:text-primary cursor-pointer"
          aria-label="Quick Menu"
        >
          <Search :size="17" />
        </button>
        <button
          @click="toggleLanguage"
          class="px-2 py-1.5 rounded-xl text-xs font-mono font-medium text-secondary hover:text-primary cursor-pointer"
        >
          {{ lang === 'en' ? 'EN' : 'JP' }}
        </button>
        <button
          @click="toggleTheme"
          class="p-2 rounded-xl text-secondary hover:text-primary cursor-pointer"
          aria-label="Toggle Theme"
        >
          <Sun v-if="isDark" :size="17" />
          <Moon v-else :size="17" />
        </button>
        <button
          @click="toggleMobileMenu"
          class="p-2 rounded-xl text-secondary hover:text-primary cursor-pointer"
          aria-label="Toggle Menu"
        >
          <Menu v-if="!isMobileMenuOpen" :size="19" />
          <X v-else :size="19" />
        </button>
      </div>
      </nav>
      <VisitorCounter />
    </div>
  </header>

  <Teleport to="body">
    <Transition name="mobile-focus">
      <div
        v-if="isMobileMenuOpen"
        class="mobile-backdrop fixed inset-0 z-[2147483645] md:hidden"
        aria-hidden="true"
        @click="closeMobileMenu"
      />
    </Transition>
    <Transition
      enter-active-class="motion-reduce:transition-none transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2 scale-98"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="motion-reduce:transition-none transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 -translate-y-2 scale-98"
    >
      <div
        v-if="isMobileMenuOpen"
        class="fixed top-18 inset-x-5 sm:inset-x-6 z-[2147483645] max-h-[calc(100dvh-5rem)] overflow-y-auto liquid-modal rounded-2xl md:hidden"
      >
        <div class="flex flex-col p-3 gap-0.5">
          <a
            v-for="link in navLinks"
            :key="link.name"
            :href="link.href"
            :aria-current="link.id === activeSection ? 'location' : undefined"
            @click="closeMobileMenu"
            class="px-3.5 py-2.5 text-sm font-medium rounded-xl transition-colors"
            :class="
              activeSection === link.id
                ? 'bg-slate-900/10 dark:bg-white/10 text-primary'
                : 'text-secondary hover:text-primary'
            "
          >
            {{ t(link.name) }}
          </a>
          <div class="h-px bg-slate-200/70 dark:bg-white/10 my-2"></div>
          <div class="flex items-center justify-between px-3.5 py-1.5">
            <span class="text-xs font-mono text-muted">Tokyo, Japan</span>
            <div class="flex items-center gap-3">
              <a
                href="https://github.com/thantzin-tz"
                target="_blank"
                rel="noopener noreferrer"
                class="text-secondary hover:text-primary"
                aria-label="GitHub"
              >
                <Github :size="18" />
              </a>
              <a
                href="https://www.linkedin.com/in/thant-zin-lin/"
                target="_blank"
                rel="noopener noreferrer"
                class="text-secondary hover:text-primary"
                aria-label="LinkedIn"
              >
                <Linkedin :size="18" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
