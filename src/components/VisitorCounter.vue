<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';

const count = ref('');
const controller = new AbortController();
const countedKey = 'tzl_visitor_counted';

async function fetchCount() {
  // Keep local development and previews out of the public total.
  const production = ['thantzinlin.com', 'www.thantzinlin.com'].includes(location.hostname);
  const key = production ? 'thantzinlin_com_portfolio_visits' : 'thantzinlin_com_portfolio_preview';
  const timeout = window.setTimeout(() => controller.abort(), 4000);
  try {
    const counted = localStorage.getItem(countedKey) === '1';
    const endpoint = counted ? 'get' : 'hit';
    const response = await fetch(`https://countapi.mileshilliard.com/api/v1/${endpoint}/${key}`, {
      cache: 'no-store',
      referrerPolicy: 'no-referrer',
      signal: controller.signal,
    });
    if (!response.ok) return;
    const { value } = await response.json();
    if (/^\d+$/.test(String(value)) && Number.isSafeInteger(Number(value))) {
      if (!counted) localStorage.setItem(countedKey, '1');
      count.value = String(value);
    }
  } catch {
    // Leave the header alone if the optional counter is blocked or offline.
  } finally {
    window.clearTimeout(timeout);
  }
}

async function loadCount() {
  // Serialize simultaneous first visits in different tabs of the same browser.
  if (!navigator.locks) return fetchCount();
  try {
    await navigator.locks.request(countedKey, { signal: controller.signal }, fetchCount);
  } catch {
    // The component may have unmounted while waiting for another tab.
  }
}

onMounted(() => {
  if (document.readyState === 'complete') loadCount();
  else window.addEventListener('load', loadCount, { once: true });
});

onUnmounted(() => {
  window.removeEventListener('load', loadCount);
  controller.abort();
});
</script>

<template>
  <span
    v-if="count"
    class="visitor-count liquid-nav ml-2 size-13 rounded-2xl grid place-items-center text-primary font-extrabold leading-none"
    :style="{ fontSize: Math.min(26, 70 / count.length) + 'px' }"
  >{{ count }}</span>
</template>

<style scoped>
/* Google Fonts Doto 800, digits only. Loaded when the count is visible. */
@font-face {
  font-family: 'Doto';
  font-weight: 800;
  font-display: swap;
  src: url('https://fonts.gstatic.com/l/font?kit=t5tJIRMbNJ6TQG7Il_EKPqP9zTnvqqGNcuvLMt1JIphFuOWez12cholDse891XwyBg&skey=e4ba8a0ac0e5e43e&v=v3') format('truetype');
}

.visitor-count {
  font-family: 'Doto', monospace;
}
</style>
