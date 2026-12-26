<script setup lang="ts">
import { inject, computed } from 'vue';
import { ShieldCheck, BookOpen, Users, Terminal } from 'lucide-vue-next';
import { translations } from '../composables/useLanguage';

const i18nContext = inject('i18n') as any;
const { t, lang } = i18nContext;

const stats = computed(() => [
  { label: t('about.stats.expLabel'), value: t('about.stats.expValue') },
  { label: t('about.stats.eduLabel'), value: t('about.stats.eduValue') },
  { label: t('about.stats.locLabel'), value: t('about.stats.locValue') },
]);

const features = computed(() => {
  const aboutTranslations = translations[lang.value as 'en' | 'jp'].about.features;
  return [
    {
      icon: ShieldCheck,
      title: aboutTranslations.code.title,
      desc: aboutTranslations.code.desc,
    },
    {
      icon: BookOpen,
      title: aboutTranslations.design.title,
      desc: aboutTranslations.design.desc,
    },
    {
      icon: Users,
      title: aboutTranslations.perf.title,
      desc: aboutTranslations.perf.desc,
    },
    {
      icon: Terminal,
      title: aboutTranslations.access.title,
      desc: aboutTranslations.access.desc,
    },
  ];
});
</script>

<template>
  <section class="py-12 md:py-16 relative">
    <div class="page-container">
      <div class="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <!-- Left Column: Summary & Key Facts -->
        <div class="lg:col-span-5 min-w-0">
          <span class="section-kicker mb-2">01 // {{ t('about.badge') }}</span>
          <h2 class="text-2xl sm:text-3xl font-display font-bold tracking-tight mb-3.5 text-primary leading-snug">
            {{ t('about.title') }}
          </h2>
          <p class="text-sm sm:text-[15px] text-secondary leading-relaxed mb-6">
            {{ t('about.desc') }}
          </p>

          <div class="grid grid-cols-3 gap-2.5">
            <div
              v-for="stat in stats"
              :key="stat.label"
              class="liquid-glass liquid-spotlight rounded-2xl p-2.5 sm:p-3.5 min-w-0"
            >
              <div class="text-sm sm:text-base font-display font-bold text-primary leading-tight mb-1">
                {{ stat.value }}
              </div>
              <div class="text-[10px] font-mono uppercase tracking-wider text-muted">
                {{ stat.label }}
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column: Core Pillars -->
        <div class="lg:col-span-7 min-w-0 grid sm:grid-cols-2 gap-3.5">
          <div
            v-for="feature in features"
            :key="feature.title"
            class="liquid-glass liquid-card-hover liquid-spotlight p-5 rounded-2xl group"
          >
            <div class="w-9 h-9 rounded-xl bg-slate-900/[0.06] dark:bg-white/[0.08] text-slate-800 dark:text-slate-200 flex items-center justify-center mb-3">
              <component :is="feature.icon" :size="17" />
            </div>
            <h3 class="text-[15px] font-display font-semibold mb-1.5 text-primary">
              {{ feature.title }}
            </h3>
            <p class="text-xs sm:text-[13px] text-secondary leading-relaxed">
              {{ feature.desc }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
