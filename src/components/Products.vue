<script setup lang="ts">
import { onUnmounted, provide, ref } from 'vue';
import { Play } from 'lucide-vue-next';
import ScreenshotCarousel from './ScreenshotCarousel.vue';
import Navbar from './Navbar.vue';
import Footer from './Footer.vue';
import { useLanguage } from '../composables/useLanguage';
import { useTheme } from '../composables/useTheme';

const language = useLanguage();
const { lang, t } = language;
provide('theme', useTheme());
provide('i18n', language);

const images = import.meta.glob<string>('../images/products/*/*.png', {
  eager: true, import: 'default',
});
const asset = (id: string, file: string) => images[`../images/products/${id}/${file}.png`];

const products = [
  {
    id: 'kanji-flashcard',
    name: 'Kanji Flashcard: JLPT N5–N1',
    icon: '漢',
    pitch: {
      en: 'Learn 2,211 JLPT kanji with Burmese & English meanings, stroke order, and smart review.',
      jp: 'ミャンマー語と英語の意味、書き順、スマート復習で、JLPTの漢字2,211字を学べます。',
    },
    features: {
      en: ['2,211 kanji', 'Burmese + English', 'Stroke order', 'Daily streak'],
      jp: ['漢字2,211字', 'ミャンマー語＋英語', '書き順', '連続学習'],
    },
    screens: [
      { file: 'flashcard', en: 'Study card', jp: '単語カード', symbol: '学' },
      { file: 'details', en: 'Kanji details', jp: '漢字の詳細', symbol: '字' },
      { file: 'stroke-order', en: 'Stroke order', jp: '書き順', symbol: '永' },
      { file: 'progress', en: 'Progress', jp: '学習の進捗', symbol: '' },
    ],
    playUrl: 'https://play.google.com/store/apps/details?id=com.thantzinlin.kanji_flashcard',
    privacyUrl: '/privacy',
  },
];

const comingSoon = ref('');
let dismissTimer: number;
function showComingSoon(id: string) {
  window.clearTimeout(dismissTimer);
  comingSoon.value = id;
  dismissTimer = window.setTimeout(() => { comingSoon.value = ''; }, 2000);
}
onUnmounted(() => window.clearTimeout(dismissTimer));
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <div class="fixed inset-0 architectural-grid pointer-events-none"></div>
    <Navbar products-page />
    <main class="relative page-container pt-28 sm:pt-36 pb-8 flex-1">
      <h1 class="font-extrabold text-4xl sm:text-5xl tracking-tight">{{ t('nav.products') }}</h1>
      <p class="text-secondary mt-3 sm:text-lg">
        {{ lang === 'en' ? 'Apps I design, build, and ship.' : '私が設計・開発・公開したアプリです。' }}
      </p>

      <article v-for="product in products" :id="product.id" :key="product.id"
        class="liquid-glass rounded-2xl mt-8 sm:mt-10 p-5 sm:p-8 lg:p-10 grid lg:grid-cols-2 items-center gap-8 scroll-mt-24">
        <div>
          <div class="flex items-center gap-4">
            <div class="size-16 sm:size-18 shrink-0 rounded-2xl overflow-hidden grid place-items-center bg-indigo-700 text-white text-4xl font-bold shadow-sm" aria-hidden="true">
              <img v-if="asset(product.id, 'icon')" :src="asset(product.id, 'icon')" alt="" />
              <span v-else>{{ product.icon }}</span>
            </div>
            <h2 class="text-xl sm:text-2xl xl:text-[1.7rem] font-bold tracking-tight text-balance">{{ product.name }}</h2>
          </div>
          <p class="mt-5 text-secondary leading-relaxed max-w-lg">{{ product.pitch[lang] }}</p>
          <ul class="mt-5 flex flex-wrap gap-2">
            <li v-for="feature in product.features[lang]" :key="feature"
              class="liquid-pill rounded-lg px-2.5 py-1.5 text-xs font-medium text-secondary">{{ feature }}</li>
          </ul>
          <div class="mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-3">
            <a :href="product.playUrl.startsWith('https://') ? product.playUrl : undefined"
              target="_blank" rel="noopener noreferrer"
              :aria-disabled="!product.playUrl.startsWith('https://')"
              class="inline-flex items-center justify-center min-h-12 gap-3 px-5 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-semibold text-sm aria-disabled:cursor-default">
              <Play :size="18" fill="currentColor" aria-hidden="true" />
              {{ lang === 'en' ? 'Get it on Google Play' : 'Google Play で入手' }}
            </a>
            <div class="relative">
              <button type="button" @click="showComingSoon(product.id)"
                class="inline-flex w-full items-center justify-center min-h-12 gap-3 px-5 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-semibold text-sm cursor-pointer">
                <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.39.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237s-.311 3.832-.067 4.562.625 1.943 1.273 2.815c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.54.571.197 1.111.115 1.652-.105.54-.221 1.322-1.057 2.235-2.754q.52-1.184.476-1.308" />
                </svg>
                App Store
              </button>
              <span role="status" class="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 pointer-events-none">
                <Transition name="toast">
                  <span v-if="comingSoon === product.id" class="block liquid-pill whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium">
                    {{ lang === 'en' ? 'Coming soon' : '近日公開' }}
                  </span>
                </Transition>
              </span>
            </div>
            <a :href="product.privacyUrl" class="inline-flex min-h-11 items-center justify-center text-secondary text-sm underline underline-offset-4 hover:text-primary">
              {{ lang === 'en' ? 'Privacy Policy' : 'プライバシーポリシー' }}
            </a>
          </div>
        </div>

        <ScreenshotCarousel :screens="product.screens.map(screen => ({
          ...screen, src: asset(product.id, screen.file),
        }))" :lang="lang" />
      </article>
    </main>
    <Footer />
  </div>
</template>

<style scoped>
.toast-enter-active, .toast-leave-active { transition: opacity 180ms ease; }
.toast-enter-from, .toast-leave-to { opacity: 0; }
@media (prefers-reduced-motion: no-preference) {
  main { animation: enter 400ms ease-out; }
}
@keyframes enter {
  from { opacity: 0; transform: translateY(8px); }
}
</style>
