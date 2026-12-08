<script setup lang="ts">
import { CheckCircle2 } from 'lucide-vue-next';
import { useToast } from '../composables/useToast';

const { toasts } = useToast();
</script>

<template>
  <teleport to="body">
    <div class="fixed bottom-6 left-1/2 -translate-x-1/2 z-[2147483645] flex flex-col gap-2 pointer-events-none">
      <TransitionGroup
        enter-active-class="transition duration-250 ease-out"
        enter-from-class="opacity-0 translate-y-3 scale-95"
        enter-to-class="opacity-100 translate-y-0 scale-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0 scale-100"
        leave-to-class="opacity-0 translate-y-2 scale-95"
      >
        <div
          v-for="toast in toasts"
          :key="toast.id"
          class="liquid-pill px-4 py-2 rounded-full flex items-center gap-2 text-xs font-medium text-primary shadow-lg"
        >
          <CheckCircle2 :size="14" class="text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>{{ toast.message }}</span>
        </div>
      </TransitionGroup>
    </div>
  </teleport>
</template>
