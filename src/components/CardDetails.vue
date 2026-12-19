<script setup lang="ts">
import { inject, ref, useId } from 'vue';
import { ChevronDown } from 'lucide-vue-next';

defineProps<{ summary?: string }>();
const { t } = inject('i18n') as any;
const expanded = ref(false);
const id = useId();
</script>

<template>
  <div class="flex items-center gap-2 md:hidden" :class="{ 'mb-2': summary }">
    <p v-if="summary" class="flex-1 text-xs sm:text-[13px] text-secondary leading-relaxed">
      {{ summary }}
    </p>
    <button
      type="button"
      class="inline-flex shrink-0 items-center gap-1 min-h-9 text-xs font-medium text-secondary hover:text-primary cursor-pointer"
      :aria-expanded="expanded"
      :aria-controls="id"
      @click.stop="expanded = !expanded"
    >
      {{ t('details') }}
      <ChevronDown :size="14" class="motion-safe:transition-transform" :class="{ 'rotate-180': expanded }" />
    </button>
  </div>
  <div
    :id="id"
    class="max-md:grid max-md:motion-safe:transition-[grid-template-rows] max-md:motion-safe:duration-250"
    :class="expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
  >
    <div class="max-md:overflow-hidden max-md:motion-safe:transition-[visibility] max-md:motion-safe:duration-250" :class="{ 'max-md:invisible': !expanded }">
      <slot />
    </div>
  </div>
</template>
