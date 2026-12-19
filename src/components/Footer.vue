<script setup lang="ts">
import { inject } from 'vue';
import { Github, Linkedin, Twitter, Instagram, Facebook } from 'lucide-vue-next';

const { t } = inject('i18n') as any;
</script>

<template>
  <footer class="py-6 max-md:pb-12 relative z-10 px-4 sm:px-6">
    <div class="max-w-6xl mx-auto">
      <div class="liquid-nav rounded-2xl px-3.5 sm:px-4 py-2.5 flex flex-col lg:flex-row items-center justify-between gap-3">
        <!-- Brand & Rights -->
        <div class="flex items-center gap-2.5">
          <a href="/#home" class="w-8 h-8 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-950 flex items-center justify-center font-display font-bold text-xs tracking-wider transition-transform duration-200 hover:scale-105">
            TZL
          </a>
          <p class="text-xs text-muted">
            {{ t('footer.rights') }}
          </p>
        </div>

        <!-- Center Pill Links (Matching Menu Bar) -->
        <div class="flex flex-wrap max-md:max-w-full max-md:[&>a]:whitespace-nowrap max-md:[&>a]:px-2 justify-center items-center gap-1 bg-slate-900/[0.03] dark:bg-white/[0.03] p-1 rounded-xl border border-slate-900/[0.05] dark:border-white/[0.06]">
          <a href="/#about" class="px-2.5 py-1 rounded-lg text-xs font-medium text-secondary hover:text-primary hover:bg-white/40 dark:hover:bg-white/10 transition-all">{{ t('nav.about') }}</a>
          <a href="/#projects" class="px-2.5 py-1 rounded-lg text-xs font-medium text-secondary hover:text-primary hover:bg-white/40 dark:hover:bg-white/10 transition-all">{{ t('nav.projects') }}</a>
          <a href="/#skills" class="px-2.5 py-1 rounded-lg text-xs font-medium text-secondary hover:text-primary hover:bg-white/40 dark:hover:bg-white/10 transition-all">{{ t('nav.skills') }}</a>
          <a href="/#contact" class="px-2.5 py-1 rounded-lg text-xs font-medium text-secondary hover:text-primary hover:bg-white/40 dark:hover:bg-white/10 transition-all">{{ t('nav.contact') }}</a>
          <a href="/products" class="px-2.5 py-1 rounded-lg text-xs font-medium text-secondary hover:text-primary hover:bg-white/40 dark:hover:bg-white/10 transition-all">{{ t('nav.products') }}</a>
        </div>

        <!-- Social Icons (Matching Menu Bar Controls) -->
        <div class="flex items-center gap-1">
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
          <a
            href="https://x.com/Thant_Zin_TZ?s=07"
            target="_blank"
            rel="noopener noreferrer"
            class="p-2 rounded-xl text-secondary hover:text-primary hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.06] transition-colors"
            aria-label="X"
          >
            <Twitter :size="15" />
          </a>
          <a
            href="https://www.instagram.com/thantzinlin_tzl"
            target="_blank"
            rel="noopener noreferrer"
            class="p-2 rounded-xl text-secondary hover:text-primary hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.06] transition-colors"
            aria-label="Instagram"
          >
            <Instagram :size="15" />
          </a>
          <a
            href="https://www.facebook.com/thantzinlin.tz/"
            target="_blank"
            rel="noopener noreferrer"
            class="p-2 rounded-xl text-secondary hover:text-primary hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.06] transition-colors"
            aria-label="Facebook"
          >
            <Facebook :size="15" />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
