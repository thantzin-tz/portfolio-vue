<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useMediaQuery } from '@vueuse/core';
import { ChevronLeft, ChevronRight, Flame, X } from 'lucide-vue-next';
import type { Language } from '../composables/useLanguage';

const props = defineProps<{
  screens: { file: string; src?: string; en: string; jp: string; symbol: string }[];
  lang: Language;
}>();

const position = ref(0);
const wrap = (index: number) => ((index % props.screens.length) + props.screens.length) % props.screens.length;
const current = computed(() => wrap(position.value));

// Keep a hidden slide on either end so the loop slides smoothly across the last/first boundary.
const slides = computed(() => [-2, -1, 0, 1, 2].map(offset => {
  const key = position.value + offset;
  return { key, offset, screen: props.screens[wrap(key)] };
}));

function goTo(index: number) {
  const distance = wrap(index - current.value);
  position.value += distance > props.screens.length / 2 ? distance - props.screens.length : distance;
}

const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
const hovering = ref(false);
const keyboardFocus = ref(false);
const touch = ref<Touch>();
const viewing = ref(false);

watch([position, reducedMotion, hovering, keyboardFocus, touch, viewing], (_, __, cleanup) => {
  if (reducedMotion.value || hovering.value || keyboardFocus.value || touch.value || viewing.value) return;
  const timer = window.setTimeout(() => position.value++, 4000);
  cleanup(() => window.clearTimeout(timer));
}, { immediate: true });

function endTouch(event: TouchEvent) {
  const start = touch.value;
  touch.value = undefined;
  if (!start || event.touches.length) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - start.clientX;
  const dy = end.clientY - start.clientY;
  if (Math.abs(dx) > Math.max(35, Math.abs(dy))) {
    event.preventDefault();
    position.value += dx < 0 ? 1 : -1;
  }
}

const viewer = ref<HTMLDialogElement>();
const selected = ref<{ src: string; alt: string }>();
function preview(src: string, alt: string) {
  viewing.value = true;
  selected.value = { src, alt };
  viewer.value?.showModal();
}

</script>

<template>
  <section class="gallery rounded-xl bg-indigo-500/[0.06] dark:bg-indigo-400/[0.08] select-none"
    :aria-label="lang === 'en' ? 'App screenshots' : 'スクリーンショット'"
    @pointerenter="hovering = $event.pointerType === 'mouse'" @pointerleave="hovering = false"
    @focusin="keyboardFocus = ($event.target as HTMLElement).matches(':focus-visible')" @focusout="keyboardFocus = false"
    @touchstart.passive="touch = $event.touches[0]" @touchend="endTouch" @touchcancel="touch = undefined"
    @keydown.left.prevent="position--" @keydown.right.prevent="position++">
    <div class="stage grid place-items-center overflow-hidden pt-6 pb-4">
      <div v-for="{ key, offset, screen } in slides" :key="key" class="screen"
        :style="{ '--offset': offset }" :class="{ active: !offset, distant: Math.abs(offset) > 1 }"
        :aria-hidden="offset !== 0">
        <button v-if="screen.src" class="block w-full h-full cursor-zoom-in rounded-[inherit] overflow-hidden"
          :disabled="offset !== 0" @click="preview(screen.src, screen[lang])">
          <img class="w-full h-full object-contain" :src="screen.src" :alt="screen[lang]" draggable="false" />
        </button>
        <div v-else class="mock flex flex-col justify-between items-center text-center">
          <span class="font-semibold">{{ screen[lang] }}</span>
          <div v-if="screen.symbol" aria-hidden="true"
            class="glyph grid place-items-center font-serif text-indigo-700 dark:text-indigo-300"
            :class="{ practice: screen.file === 'stroke-order' }">{{ screen.symbol }}</div>
          <template v-else>
            <Flame class="w-2/5 h-auto text-orange-500" fill="currentColor" aria-hidden="true" />
            <div class="grid grid-cols-7 gap-[0.6cqi]" aria-hidden="true">
              <span v-for="day in 21" :key="day" class="size-[min(2cqi,0.65rem)] rounded-full"
                :class="day <= 16 ? 'bg-indigo-500' : 'bg-slate-400/30'"></span>
            </div>
          </template>
          <span class="text-secondary">{{ lang === 'en' ? 'Placeholder' : '仮画像' }}</span>
        </div>
      </div>
    </div>
    <div class="flex items-center justify-center gap-2 pb-4">
      <button class="liquid-pill size-11 rounded-full grid place-items-center cursor-pointer"
        :aria-label="lang === 'en' ? 'Previous screenshot' : '前の画像'" @click="position--">
        <ChevronLeft :size="18" />
      </button>
      <div class="flex">
        <button v-for="(screen, index) in screens" :key="screen.file" class="w-7 h-11 grid place-items-center cursor-pointer"
          :aria-label="screen[lang]" :aria-current="current === index ? 'true' : undefined" @click="goTo(index)">
          <span class="size-2 rounded-full" :class="current === index ? 'bg-indigo-600 dark:bg-indigo-300' : 'bg-slate-400/50'" />
        </button>
      </div>
      <button class="liquid-pill size-11 rounded-full grid place-items-center cursor-pointer"
        :aria-label="lang === 'en' ? 'Next screenshot' : '次の画像'" @click="position++">
        <ChevronRight :size="18" />
      </button>
    </div>
    <dialog @close="viewing = false" ref="viewer" :aria-label="selected?.alt" class="m-auto bg-transparent backdrop:bg-black/80" @click.self="viewer?.close()">
      <img v-if="selected" :src="selected.src" :alt="selected.alt" class="max-h-[85dvh] object-contain rounded-xl" />
      <button class="absolute top-2 right-2 rounded-full bg-black/75 text-white size-11 grid place-items-center cursor-pointer"
        :aria-label="lang === 'en' ? 'Close' : '閉じる'" @click="viewer?.close()"><X /></button>
    </dialog>
  </section>
</template>

<style scoped>
.gallery { container-type: inline-size; touch-action: pan-y pinch-zoom; }
.stage { grid-template-columns: minmax(0, 1fr); }
.screen {
  grid-area: 1 / 1;
  width: min(49cqi, 12rem);
  aspect-ratio: 1 / 2;
  border-radius: min(4cqi, 1.3rem);
  background: var(--bg-page);
  border: 1px solid var(--glass-border-outer);
  box-shadow: var(--glass-shadow);
  transform: translateX(calc(var(--offset) * 86%)) scale(.8);
  opacity: .48;
}
.active {
  z-index: 1;
  transform: translateX(0) scale(1);
  box-shadow: var(--glass-shadow-hover);
  opacity: 1;
}
.distant { opacity: 0; pointer-events: none; }
.mock {
  height: 100%;
  padding: min(7cqi, 2rem) 0;
  font-size: clamp(11px, 3.2cqi, 15px);
}
.glyph { font-size: min(18cqi, 5rem); width: 75%; aspect-ratio: 1; }
.practice {
  border: 1px solid var(--glass-border-outer);
  background: linear-gradient(var(--glass-border-outer), var(--glass-border-outer)) center / 1px 100% no-repeat,
              linear-gradient(var(--glass-border-outer), var(--glass-border-outer)) center / 100% 1px no-repeat;
}

@media (prefers-reduced-motion: no-preference) {
  .screen { transition: transform 550ms ease-in-out, opacity 550ms ease-in-out; }
}
</style>
