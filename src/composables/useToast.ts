import { ref } from 'vue';

export interface ToastItem {
  id: number;
  message: string;
}

const toasts = ref<ToastItem[]>([]);

export function useToast() {
  const showToast = (message: string, duration = 2600) => {
    const id = Date.now() + Math.random();
    toasts.value.push({ id, message });
    setTimeout(() => {
      toasts.value = toasts.value.filter((t) => t.id !== id);
    }, duration);
  };

  return {
    toasts,
    showToast,
  };
}
