<script setup lang="ts">
import { Mail, Send, MapPin, Phone, Copy } from 'lucide-vue-next';
import { ref, inject } from 'vue';
import { useToast } from '../composables/useToast';
import { copyToClipboard } from '../utils/actions';

const { t } = inject('i18n') as any;
const { showToast } = useToast();

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: '',
});

const isSubmitting = ref(false);
const isSuccess = ref(false);

const copyValue = async (text: string, label: string) => {
  await copyToClipboard(text);
  showToast(`${label}: ${text}`);
};

const handleSubmit = () => {
  isSubmitting.value = true;
  setTimeout(() => {
    isSubmitting.value = false;
    isSuccess.value = true;
    showToast(t('contact.form.success'));
    form.value = { name: '', email: '', subject: '', message: '' };
    setTimeout(() => (isSuccess.value = false), 5000);
  }, 700);
};
</script>

<template>
  <section class="py-12 md:py-16 relative">
    <div class="max-w-6xl mx-auto px-5 sm:px-6">
      <div class="max-w-xl mb-7">
        <span class="section-kicker mb-2">05 // {{ t('contact.badge') }}</span>
        <h2 class="text-2xl sm:text-3xl font-display font-bold tracking-tight mb-2 text-primary">
          {{ t('contact.title') }}
        </h2>
        <p class="text-sm sm:text-[15px] text-secondary">
          {{ t('contact.desc') }}
        </p>
      </div>

      <div class="grid lg:grid-cols-12 gap-5 items-start">
        <!-- Contact Cards -->
        <div class="lg:col-span-4 space-y-3">
          <div class="liquid-glass liquid-card-hover liquid-spotlight p-4 rounded-2xl flex items-center justify-between gap-3">
            <a href="mailto:thantzinlin.dev@gmail.com" class="flex items-center gap-3.5 min-w-0">
              <div class="w-10 h-10 rounded-xl bg-slate-900/[0.06] dark:bg-white/[0.08] text-slate-800 dark:text-slate-200 flex items-center justify-center shrink-0">
                <Mail :size="17" />
              </div>
              <div class="min-w-0">
                <div class="text-[10px] font-mono uppercase tracking-wider text-muted">{{ t('contact.emailLabel') }}</div>
                <div class="text-sm font-medium text-primary truncate">thantzinlin.dev@gmail.com</div>
              </div>
            </a>
            <button
              @click="copyValue('thantzinlin.dev@gmail.com', t('contact.emailLabel'))"
              class="p-2 rounded-lg text-muted hover:text-primary hover:bg-white/60 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              :title="t('contact.copyHint')"
            >
              <Copy :size="14" />
            </button>
          </div>

          <div class="liquid-glass liquid-spotlight p-4 rounded-2xl flex items-center gap-3.5">
            <div class="w-10 h-10 rounded-xl bg-slate-900/[0.06] dark:bg-white/[0.08] text-slate-800 dark:text-slate-200 flex items-center justify-center shrink-0">
              <MapPin :size="17" />
            </div>
            <div>
              <div class="text-[10px] font-mono uppercase tracking-wider text-muted">{{ t('contact.locationLabel') }}</div>
              <div class="text-sm font-medium text-primary">Tokyo, Japan</div>
            </div>
          </div>

          <div class="liquid-glass liquid-card-hover liquid-spotlight p-4 rounded-2xl flex items-center justify-between gap-3">
            <a href="tel:+817015565647" class="flex items-center gap-3.5 min-w-0">
              <div class="w-10 h-10 rounded-xl bg-slate-900/[0.06] dark:bg-white/[0.08] text-slate-800 dark:text-slate-200 flex items-center justify-center shrink-0">
                <Phone :size="17" />
              </div>
              <div class="min-w-0">
                <div class="text-[10px] font-mono uppercase tracking-wider text-muted">{{ t('contact.callLabel') }}</div>
                <div class="text-sm font-medium text-primary">+81 070-1556-5647</div>
              </div>
            </a>
            <button
              @click="copyValue('+81 070-1556-5647', t('contact.callLabel'))"
              class="p-2 rounded-lg text-muted hover:text-primary hover:bg-white/60 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              :title="t('contact.copyHint')"
            >
              <Copy :size="14" />
            </button>
          </div>
        </div>

        <!-- Liquid Glass Contact Form -->
        <div class="lg:col-span-8">
          <form @submit.prevent="handleSubmit" class="liquid-glass p-6 sm:p-7 rounded-2xl space-y-4">
            <div class="grid sm:grid-cols-2 gap-4">
              <div class="space-y-1.5">
                <label class="text-[10px] font-mono uppercase tracking-wider text-muted">{{ t('contact.form.name') }}</label>
                <input
                  v-model="form.name"
                  type="text"
                  required
                  placeholder="Tanaka Taro"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-white/60 dark:bg-white/[0.04] border border-slate-900/[0.08] dark:border-white/10 focus:border-slate-900 dark:focus:border-white/50 focus:ring-2 focus:ring-slate-900/10 dark:focus:ring-white/10 outline-none transition-all text-sm text-primary"
                />
              </div>
              <div class="space-y-1.5">
                <label class="text-[10px] font-mono uppercase tracking-wider text-muted">{{ t('contact.form.email') }}</label>
                <input
                  v-model="form.email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-white/60 dark:bg-white/[0.04] border border-slate-900/[0.08] dark:border-white/10 focus:border-slate-900 dark:focus:border-white/50 focus:ring-2 focus:ring-slate-900/10 dark:focus:ring-white/10 outline-none transition-all text-sm text-primary"
                />
              </div>
            </div>

            <div class="space-y-1.5">
              <label class="text-[10px] font-mono uppercase tracking-wider text-muted">{{ t('contact.form.subject') }}</label>
              <input
                v-model="form.subject"
                type="text"
                required
                placeholder="Engineering Inquiry"
                class="w-full px-3.5 py-2.5 rounded-xl bg-white/60 dark:bg-white/[0.04] border border-slate-900/[0.08] dark:border-white/10 focus:border-slate-900 dark:focus:border-white/50 focus:ring-2 focus:ring-slate-900/10 dark:focus:ring-white/10 outline-none transition-all text-sm text-primary"
              />
            </div>

            <div class="space-y-1.5">
              <label class="text-[10px] font-mono uppercase tracking-wider text-muted">{{ t('contact.form.message') }}</label>
              <textarea
                v-model="form.message"
                rows="4"
                required
                placeholder="Share details about the role or project..."
                class="w-full px-3.5 py-2.5 rounded-xl bg-white/60 dark:bg-white/[0.04] border border-slate-900/[0.08] dark:border-white/10 focus:border-slate-900 dark:focus:border-white/50 focus:ring-2 focus:ring-slate-900/10 dark:focus:ring-white/10 outline-none transition-all text-sm text-primary resize-none"
              ></textarea>
            </div>

            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                :disabled="isSubmitting"
                class="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-sm font-semibold hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors disabled:opacity-50 cursor-pointer"
              >
                <template v-if="!isSubmitting">
                  <Send :size="15" />
                  <span>{{ t('contact.form.submit') }}</span>
                </template>
                <template v-else>
                  <div class="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin"></div>
                  <span>{{ t('contact.form.sending') }}</span>
                </template>
              </button>

              <Transition
                enter-active-class="transition duration-200 ease-out"
                enter-from-class="opacity-0 translate-y-1"
                enter-to-class="opacity-100 translate-y-0"
              >
                <p v-if="isSuccess" class="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  {{ t('contact.form.success') }}
                </p>
              </Transition>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
