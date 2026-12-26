<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';

const countedKey = 'tzl_visitor_counted';
const cachedCountKey = 'tzl_visitor_count_cache';

function isValidCount(value: unknown): boolean {
  return /^\d+$/.test(String(value)) && Number.isSafeInteger(Number(value));
}

function getStorageItem(storageKey: string): string | null {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

function setStorageItem(storageKey: string, value: string): void {
  try {
    localStorage.setItem(storageKey, value);
  } catch {
    // Ignore storage write failures in restricted browsing modes.
  }
}

function readCachedCount(): string {
  const cached = getStorageItem(cachedCountKey);
  return cached && isValidCount(cached) ? cached : '';
}

const count = ref(readCachedCount());
const controller = new AbortController();

async function fetchCount() {
  // Keep local development and previews out of the public total.
  const production = ['thantzinlin.com', 'www.thantzinlin.com'].includes(location.hostname);
  const key = production ? 'thantzinlin_com_portfolio_visits' : 'thantzinlin_com_portfolio_preview';
  const timeout = window.setTimeout(() => controller.abort(), 4000);
  try {
    const counted = getStorageItem(countedKey) === '1';
    const endpoint = counted ? 'get' : 'hit';
    const response = await fetch(`https://countapi.mileshilliard.com/api/v1/${endpoint}/${key}`, {
      cache: 'no-store',
      referrerPolicy: 'no-referrer',
      signal: controller.signal,
    });
    if (!response.ok) return;
    const { value } = await response.json();
    if (isValidCount(value)) {
      const normalized = String(value);
      if (!counted) setStorageItem(countedKey, '1');
      setStorageItem(cachedCountKey, normalized);
      count.value = normalized;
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
  <div
    class="visitor-slot shrink-0 flex items-center justify-end"
    :class="{ 'is-visible': Boolean(count) }"
    :aria-hidden="!count"
  >
    <Transition name="visitor-pill">
      <span
        v-if="count"
        class="visitor-count liquid-nav ml-2 size-13 shrink-0 rounded-2xl grid place-items-center text-primary font-extrabold leading-none"
        :style="{ fontSize: Math.min(26, 70 / count.length) + 'px' }"
      >{{ count }}</span>
    </Transition>
  </div>
</template>

<style scoped>
/* Google Fonts Doto 800, digits only. Loaded when the count is visible. */
@font-face {
  font-family: 'Doto';
  font-weight: 800;
  font-display: swap;
  src: url('https://fonts.gstatic.com/l/font?kit=t5tJIRMbNJ6TQG7Il_EKPqP9zTnvqqGNcuvLMt1JIphFuOWez12cholDse891XwyBg&skey=e4ba8a0ac0e5e43e&v=v3') format('truetype');
}

.visitor-slot {
  width: 0;
  transition: width 380ms cubic-bezier(0.22, 1, 0.36, 1);
}

.visitor-slot.is-visible {
  width: 3.75rem;
}

.visitor-count {
  font-family: 'Doto', monospace;
}

.visitor-pill-enter-active {
  transition:
    opacity 300ms ease 80ms,
    transform 360ms cubic-bezier(0.22, 1, 0.36, 1) 50ms;
}

.visitor-pill-enter-from {
  opacity: 0;
  transform: scale(0.9);
}

@media (prefers-reduced-motion: reduce) {
  .visitor-slot,
  .visitor-pill-enter-active {
    transition: none;
  }
}
</style>
