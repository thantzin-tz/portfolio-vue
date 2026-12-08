<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue';

interface Props {
  text: string;
  speed?: number;
  delay?: number;
}

const props = withDefaults(defineProps<Props>(), {
  speed: 16,
  delay: 260,
});

const displayed = ref('');
let typingTimer: number | undefined;

const clearTypingTimer = () => {
  if (typingTimer) {
    clearTimeout(typingTimer);
    typingTimer = undefined;
  }
};

const startTyping = (fullText: string) => {
  clearTypingTimer();
  displayed.value = '';
  let index = 0;

  const step = () => {
    if (index < fullText.length) {
      index += 1;
      displayed.value = fullText.slice(0, index);
      const ch = fullText[index - 1];
      const pause = ch === ',' || ch === '、' ? props.speed * 3 : ch === '.' || ch === '。' ? props.speed * 4.5 : props.speed;
      typingTimer = window.setTimeout(step, pause);
    }
  };

  typingTimer = window.setTimeout(step, props.delay);
};

onMounted(() => {
  startTyping(props.text);
});

watch(
  () => props.text,
  (newText) => {
    startTyping(newText);
  }
);

onUnmounted(() => {
  clearTypingTimer();
});
</script>

<template>
  <div class="relative">
    <!-- Reserves exact height to prevent layout shift while typing -->
    <p class="invisible select-none" aria-hidden="true">{{ text }}</p>
    <p class="absolute inset-0">
      <span>{{ displayed }}</span>
      <span
        class="inline-block w-[2px] h-[1.05em] align-[-0.14em] ml-0.5 bg-slate-900 dark:bg-white/90 caret-blink"
        aria-hidden="true"
      ></span>
    </p>
  </div>
</template>
