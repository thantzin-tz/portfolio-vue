<template>
  <teleport to="body">
    <div class="fixed bottom-6 right-6 transform-none" style="z-index: 2147483644;">
      <!-- Liquid Glass Floating Toggle -->
      <button
        @click="handleToggle"
        class="w-12 h-12 rounded-2xl liquid-pill flex items-center justify-center text-primary shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer relative"
        aria-label="Toggle AI Assistant"
      >
        <MessageSquare v-if="!isOpen" :size="20" />
        <X v-else :size="20" />
        <span
          v-if="!isOpen"
          class="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full"
        ></span>
      </button>

      <!-- Liquid Glass Chat Panel -->
      <Transition
        enter-active-class="transition duration-250 ease-out"
        enter-from-class="opacity-0 translate-y-4 scale-95"
        enter-to-class="opacity-100 translate-y-0 scale-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0 scale-100"
        leave-to-class="opacity-0 translate-y-4 scale-95"
      >
        <div
          v-if="isOpen"
          class="absolute bottom-16 right-0 w-[350px] max-w-[calc(100vw-2rem)] h-[480px] liquid-modal rounded-3xl flex flex-col overflow-hidden"
        >
          <!-- Header -->
          <div class="px-5 py-3.5 border-b border-slate-900/[0.06] dark:border-white/10 flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <div class="w-8 h-8 rounded-xl bg-slate-900/[0.06] dark:bg-white/[0.08] text-primary flex items-center justify-center">
                <Bot :size="16" />
              </div>
              <div>
                <div class="text-xs font-display font-semibold text-primary">{{ t('chat.title') }}</div>
                <div class="flex items-center gap-1.5">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  <span class="text-[10px] font-mono uppercase tracking-wider text-muted">{{ t('chat.status') }}</span>
                </div>
              </div>
            </div>
            <button
              @click="handleToggle"
              class="p-1.5 rounded-lg text-muted hover:text-primary transition-colors cursor-pointer"
              aria-label="Close chat"
            >
              <X :size="16" />
            </button>
          </div>

          <!-- Messages -->
          <div
            ref="scrollContainer"
            class="flex-1 overflow-y-auto p-4 space-y-3 scroll-smooth"
          >
            <div
              v-for="msg in messages"
              :key="msg.id"
              class="flex flex-col"
              :class="[msg.sender === 'user' ? 'items-end' : 'items-start']"
            >
              <div
                class="max-w-[85%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed"
                :class="[
                  msg.sender === 'user'
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 rounded-tr-none'
                    : 'bg-white/75 dark:bg-white/[0.07] border border-slate-900/[0.06] dark:border-white/[0.08] text-primary rounded-tl-none'
                ]"
              >
                {{ msg.text }}
              </div>
              <span class="text-[10px] font-mono text-muted mt-1 px-1">
                {{ msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }}
              </span>
            </div>

            <div v-if="isTyping" class="flex items-start">
              <div class="bg-white/75 dark:bg-white/[0.07] border border-slate-900/[0.06] dark:border-white/[0.08] px-3.5 py-2.5 rounded-2xl rounded-tl-none">
                <div class="flex gap-1">
                  <div class="w-1.5 h-1.5 bg-slate-500 dark:bg-slate-300 rounded-full animate-bounce" style="animation-delay: 0s"></div>
                  <div class="w-1.5 h-1.5 bg-slate-500 dark:bg-slate-300 rounded-full animate-bounce" style="animation-delay: 0.15s"></div>
                  <div class="w-1.5 h-1.5 bg-slate-500 dark:bg-slate-300 rounded-full animate-bounce" style="animation-delay: 0.3s"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Quick Prompts -->
          <div class="px-4 py-2 flex gap-1.5 overflow-x-auto no-scrollbar border-t border-slate-900/[0.05] dark:border-white/[0.06]">
            <button
              v-for="q in predefinedQuestions"
              :key="q"
              @click="sendMessage(q)"
              class="whitespace-nowrap px-2.5 py-1 rounded-lg bg-white/60 dark:bg-white/[0.06] border border-slate-900/[0.07] dark:border-white/10 text-[11px] font-medium text-secondary hover:text-primary transition-colors cursor-pointer"
            >
              {{ q }}
            </button>
          </div>

          <!-- Input -->
          <div class="p-3 border-t border-slate-900/[0.06] dark:border-white/10">
            <form @submit.prevent="sendMessage(input)" class="relative">
              <input
                v-model="input"
                type="text"
                :placeholder="t('chat.placeholder')"
                class="w-full pl-3.5 pr-11 py-2.5 rounded-xl bg-white/70 dark:bg-white/[0.05] border border-slate-900/[0.08] dark:border-white/10 focus:border-slate-900 dark:focus:border-white/50 outline-none transition-colors text-[13px] text-primary"
              />
              <button
                type="submit"
                class="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-950 flex items-center justify-center hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors cursor-pointer"
                aria-label="Send message"
              >
                <Send :size="14" />
              </button>
            </form>
          </div>
        </div>
      </Transition>
    </div>
  </teleport>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick, inject, computed, watch } from 'vue';
import { MessageSquare, X, Send, Bot } from 'lucide-vue-next';
import { GoogleGenAI } from '@google/genai';
import { translations } from '../composables/useLanguage';
import { useChat } from '../composables/useAiChat';

const i18nContext = inject('i18n') as any;
const { t, lang } = i18nContext;

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

const { isOpen, toggleChat } = useChat();
const input = ref('');
const messages = ref<Message[]>([]);
const isTyping = ref(false);
const scrollContainer = ref<HTMLElement | null>(null);

const scrollToBottom = async () => {
  await nextTick();
  if (scrollContainer.value) {
    scrollContainer.value.scrollTop = scrollContainer.value.scrollHeight;
  }
};

const predefinedQuestions = computed(() => t('chat.questions'));

const getSystemInstruction = () => {
  const currentLang = lang.value as 'en' | 'jp';
  return translations[currentLang].chat.systemInstruction;
};

const getAIResponse = async (userText: string): Promise<string> => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    const text = userText.toLowerCase();
    const currentLangValue = lang.value as 'en' | 'jp';
    const fallbackResponses = translations[currentLangValue].chat.fallbackResponses;

    if (text.includes('project') || text.includes('system') || text.includes('システム') || text.includes('実績')) {
      return fallbackResponses.projects;
    } else if (text.includes('tech') || text.includes('stack') || text.includes('skill') || text.includes('技術') || text.includes('スタック')) {
      return fallbackResponses.skills;
    } else if (text.includes('contact') || text.includes('連絡') || text.includes('問い合わせ')) {
      return fallbackResponses.contact;
    } else if (text.includes('strength') || text.includes('strong') || text.includes('強み')) {
      return fallbackResponses.strengths;
    } else if (text.includes('experience') || text.includes('summarize') || text.includes('about') || text.includes('経歴') || text.includes('要約')) {
      return fallbackResponses.experience || fallbackResponses.about;
    }
    return fallbackResponses.default;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userText,
      config: {
        systemInstruction: getSystemInstruction(),
      },
    });
    return response.text || "I'm sorry, I couldn't process that. Please try again or reach out via the contact form.";
  } catch (error) {
    console.error('Gemini API Error:', error);
    return "I'm having trouble connecting right now. Please try again shortly or use the contact form.";
  }
};

const sendMessage = async (text: string) => {
  if (!text.trim()) return;

  messages.value.push({
    id: Date.now(),
    text,
    sender: 'user',
    timestamp: new Date(),
  });

  input.value = '';
  scrollToBottom();

  isTyping.value = true;
  const aiResponse = await getAIResponse(text);
  isTyping.value = false;

  messages.value.push({
    id: Date.now() + 1,
    text: aiResponse,
    sender: 'ai',
    timestamp: new Date(),
  });
  scrollToBottom();
};

const handleToggle = () => {
  toggleChat();
};

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isOpen.value) {
    toggleChat();
  }
};

watch(isOpen, (open) => {
  if (open) scrollToBottom();
});

watch(lang, () => {
  if (messages.value.length > 0 && messages.value[0].id === 1) {
    messages.value[0].text = t('chat.initial');
  }
});

onMounted(() => {
  messages.value.push({
    id: 1,
    text: t('chat.initial'),
    sender: 'ai',
    timestamp: new Date(),
  });
  window.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
});
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
