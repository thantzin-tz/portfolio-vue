<script setup lang="ts">
import { onMounted, onUnmounted, ref, inject } from 'vue';
import { ArrowRight, Download, Copy, Check, Clock, MessageSquare } from 'lucide-vue-next';
import gsap from 'gsap';
import { useChat } from '../composables/useAiChat';
import { useToast } from '../composables/useToast';
import { copyToClipboard, downloadCV } from '../utils/actions';
import TypedText from './TypedText.vue';

const { t } = inject('i18n') as any;
const { openChat } = useChat();
const { showToast } = useToast();

const tokyoTime = ref('');
const copied = ref(false);
let clockTimer: number | undefined;
let copiedTimer: number | undefined;

const updateTokyoClock = () => {
  tokyoTime.value = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Tokyo',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
};

const copyEmail = async () => {
  const email = 'contact@thantzinlin.com';
  const ok = await copyToClipboard(email);
  if (ok) {
    copied.value = true;
    showToast(t('hero.emailCopied'));
    if (copiedTimer) clearTimeout(copiedTimer);
    copiedTimer = window.setTimeout(() => {
      copied.value = false;
    }, 2000);
  } else {
    showToast(email);
  }
};

onMounted(() => {
  updateTokyoClock();
  clockTimer = window.setInterval(updateTokyoClock, 15000);

  gsap.from('.hero-stagger', {
    y: 16,
    opacity: 0,
    duration: 0.5,
    stagger: 0.07,
    ease: 'power2.out',
    clearProps: 'transform,opacity',
  });
});

onUnmounted(() => {
  if (clockTimer) clearInterval(clockTimer);
  if (copiedTimer) clearTimeout(copiedTimer);
});
</script>

<template>
  <section class="relative pt-20 pb-5 md:pt-28 md:pb-16 overflow-hidden">
    <div class="max-w-6xl mx-auto px-5 sm:px-6 relative z-10">
      <div class="liquid-glass liquid-spotlight rounded-3xl p-4 md:p-9 lg:p-11">
        <div class="flex flex-col-reverse md:flex-row items-center justify-between gap-3 md:gap-8 lg:gap-12">
          <div class="flex-1 text-center md:text-left max-w-full md:max-w-2xl">
            <div class="hero-stagger inline-flex items-center gap-2 px-3 py-1 rounded-full liquid-pill mb-3 md:mb-5">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400"></span>
              <span class="text-xs font-medium text-secondary">{{ t('hero.badge') }}</span>
            </div>

            <p class="hero-stagger section-kicker mb-1 md:mb-2">
              00 // {{ t('hero.role') }}
            </p>

            <h1 class="hero-stagger text-4xl sm:text-5xl lg:text-[3.4rem] font-display font-bold tracking-tight leading-[1.08] mb-2 md:mb-4 text-primary">
              {{ t('hero.title1') }}
            </h1>

            <div class="hero-stagger text-sm sm:text-base text-secondary leading-relaxed mb-4 md:mb-7">
              <TypedText :text="t('hero.desc')" :speed="16" :delay="260" />
            </div>

            <div class="hero-stagger flex flex-wrap items-center justify-center md:justify-start gap-2 md:gap-2.5 mb-4 md:mb-7">
              <a
                href="#projects"
                class="group inline-flex items-center gap-2 px-3 md:px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-sm font-semibold hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors shadow-sm"
              >
                <span>{{ t('hero.ctaPrimary') }}</span>
                <ArrowRight :size="15" class="group-hover:translate-x-0.5 transition-transform" />
              </a>

              <button
                @click="downloadCV"
                class="inline-flex items-center gap-2 px-3 md:px-4 py-2.5 rounded-xl liquid-pill text-sm font-semibold text-primary cursor-pointer"
              >
                <Download :size="15" />
                <span>{{ t('hero.ctaSecondary') }}</span>
              </button>

              <button
                @click="copyEmail"
                class="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl liquid-pill text-xs sm:text-sm font-medium text-secondary hover:text-primary cursor-pointer"
              >
                <Check v-if="copied" :size="14" class="text-emerald-600 dark:text-emerald-400" />
                <Copy v-else :size="14" />
                <span>{{ t('hero.copyEmail') }}</span>
              </button>
            </div>

            <div class="hero-stagger grid grid-cols-3 divide-x divide-slate-900/[0.08] dark:divide-white/[0.08] rounded-2xl bg-white/55 dark:bg-white/[0.03] border border-slate-900/[0.07] dark:border-white/[0.07] max-w-md mx-auto md:mx-0">
              <div
                v-for="m in t('hero.metrics')"
                :key="m.label"
                class="px-1 md:px-3.5 py-2.5 text-center md:text-left"
              >
                <div class="text-sm sm:text-base font-display font-bold text-primary">{{ m.value }}</div>
                <div class="text-[10px] font-mono text-muted max-md:wrap-anywhere md:truncate">
                  <template v-if="m.mobileLabel">
                    <span class="md:hidden">{{ m.mobileLabel }}</span>
                    <span class="hidden md:inline">{{ m.label }}</span>
                  </template>
                  <template v-else>{{ m.label }}</template>
                </div>
              </div>
            </div>
          </div>

          <div class="hero-stagger shrink-0 flex flex-col items-center gap-1 md:gap-3 max-md:max-w-full">
            <div class="w-32 h-32 md:w-52 md:h-52 lg:w-60 lg:h-60 p-1.5">
              <div class="w-full h-full rounded-2xl liquid-glass p-[3px] shadow-sm dark:shadow-black/20">
                <img
                  src="/images/tzl-photo.png"
                  alt="Thant Zin Lin"
                  class="w-full h-full rounded-xl object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div class="flex items-center gap-2 max-md:flex-wrap max-md:justify-center">
              <div class="liquid-pill px-3 py-1.5 rounded-full flex items-center gap-1.5 text-[11px] font-mono text-secondary">
                <Clock :size="12" class="text-slate-700 dark:text-slate-300" />
                <span>{{ t('hero.location') }} {{ tokyoTime }}</span>
              </div>
              <button
                @click="openChat"
                class="liquid-pill px-3 py-1.5 rounded-full flex items-center gap-1.5 text-[11px] font-medium text-primary cursor-pointer"
              >
                <MessageSquare :size="12" />
                <span>{{ t('chat.title') }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
