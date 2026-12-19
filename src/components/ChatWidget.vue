<template>
  <teleport to="body">
    <div class="fixed bottom-6 right-6 transform-none" style="z-index: 2147483644;">
      <Transition name="mobile-focus">
        <div
          v-if="isOpen"
          class="mobile-backdrop fixed inset-0 md:hidden"
          aria-hidden="true"
          @click="closeChat"
        />
      </Transition>

      <!-- Liquid Glass Floating Toggle -->
      <button
        @click="handleToggle"
        class="w-12 h-12 rounded-2xl liquid-pill flex items-center justify-center text-primary shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer relative"
        :aria-label="isOpen ? t('chat.close') : t('palette.openAi')"
        :title="t('chat.title')"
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
        enter-active-class="max-md:motion-reduce:transition-none transition duration-250 ease-out"
        enter-from-class="opacity-0 translate-y-4 scale-95"
        enter-to-class="opacity-100 translate-y-0 scale-100"
        leave-active-class="max-md:motion-reduce:transition-none transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0 scale-100"
        leave-to-class="opacity-0 translate-y-4 scale-95"
      >
        <div
          v-if="isOpen"
          class="absolute bottom-16 right-0 w-[350px] max-w-[calc(100vw-2rem)] h-[480px] max-h-[calc(100dvh-6rem)] liquid-nav rounded-3xl flex flex-col overflow-hidden"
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
              :aria-label="t('chat.close')"
            >
              <X :size="16" />
            </button>
          </div>

          <!-- Messages -->
          <div
            ref="scrollContainer"
            class="min-h-0 flex-1 overflow-y-auto p-4 space-y-3 motion-safe:scroll-smooth"
          >
            <div
              v-for="msg in messages"
              :key="msg.id"
              class="flex flex-col"
              :class="[msg.sender === 'user' ? 'items-end' : 'items-start']"
            >
              <div
                :role="msg.id === typingId ? 'button' : undefined"
                :tabindex="msg.id === typingId ? 0 : undefined"
                @click="skipReply(msg.id)"
                @keydown.enter="skipReply(msg.id)"
                @keydown.space="skipReply(msg.id)"
                class="max-w-[85%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed"
                :class="[
                  msg.id === typingId && 'cursor-pointer',
                  msg.sender === 'user'
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 rounded-tr-none'
                    : 'bg-white/75 dark:bg-white/[0.07] border border-slate-900/[0.06] dark:border-white/[0.08] text-primary rounded-tl-none'
                ]"
              >
                <div v-if="!msg.text" class="flex gap-1 py-1">
                  <span v-for="dot in 3" :key="dot"
                    class="typing-dot size-1.5 rounded-full bg-slate-500 dark:bg-slate-300"
                    :style="{ animationDelay: (dot - 1) * 120 + 'ms' }"></span>
                </div>
                <template v-else-if="msg.sender === 'ai' && msg.text.endsWith('/products')">
                  {{ msg.text.slice(0, -'/products'.length) }} <a href="/products" class="underline">/products</a>
                </template>
                <template v-else>{{ msg.text }}</template>
              </div>
              <span v-if="msg.text" class="text-[10px] font-mono text-muted mt-1 px-1">
                {{ msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }}
              </span>
            </div>
          </div>

          <!-- Quick Prompts -->
          <div
            class="suggestions shrink-0 px-3 py-2 flex flex-nowrap gap-1.5 overflow-x-auto select-none border-t border-slate-900/[0.05] dark:border-white/[0.06]"
            @pointerdown="startDrag"
            @pointermove="dragSuggestions"
            @pointerup="drag = null"
            @pointercancel="drag = null"
            @pointerleave="drag = null"
            @click.capture="preventDragClick"
          >
            <button
              v-for="(q, topic) in chatContent.questions"
              :key="topic"
              type="button"
              @click="sendMessage(q, chatContent.fallbackResponses[topic])"
              class="shrink-0 whitespace-nowrap px-2.5 py-1 rounded-lg bg-white/60 dark:bg-white/[0.06] border border-slate-900/[0.07] dark:border-white/10 text-[11px] font-medium text-secondary hover:text-primary transition-colors cursor-pointer"
            >
              {{ q }}
            </button>
          </div>

          <!-- Input -->
          <div class="shrink-0 p-3 border-t border-slate-900/[0.06] dark:border-white/10">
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
import { useMediaQuery } from '@vueuse/core';
import { reactive, ref, onMounted, onUnmounted, nextTick, inject, computed, watch } from 'vue';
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

const { isOpen, toggleChat, closeChat } = useChat();
const input = ref('');
const messages = ref<Message[]>([]);
const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
const typingId = ref<number | null>(null);
let nextId = 2;
let typingTimer: number | undefined;
let finishTyping: (() => void) | undefined;
const scrollContainer = ref<HTMLElement | null>(null);

// Touch and trackpad scrolling are native. Only mouse drags need handling.
let drag: { x: number; left: number } | null = null;
let dragged = false;

function startDrag(event: PointerEvent) {
  dragged = false;
  if (event.pointerType !== 'mouse' || event.button !== 0) return;
  drag = { x: event.clientX, left: (event.currentTarget as HTMLElement).scrollLeft };
}

function dragSuggestions(event: PointerEvent) {
  if (!drag || !event.buttons) return;
  const distance = event.clientX - drag.x;
  if (!dragged && Math.abs(distance) < 5) return;
  const row = event.currentTarget as HTMLElement;
  if (!dragged) row.setPointerCapture(event.pointerId);
  dragged = true;
  row.scrollLeft = drag.left - distance;
}

function preventDragClick(event: MouseEvent) {
  if (dragged && event.detail > 0) event.stopPropagation();
}

const scrollToBottom = async () => {
  await nextTick();
  if (scrollContainer.value) {
    scrollContainer.value.scrollTop = scrollContainer.value.scrollHeight;
  }
};

const chatContent = computed(() => translations[lang.value as 'en' | 'jp'].chat);

const getSystemInstruction = () => {
  const currentLang = lang.value as 'en' | 'jp';
  const { chat, projects, skills, about } = translations[currentLang];
  const answers = chat.fallbackResponses;
  return [
    chat.systemInstruction,
    'Use only the facts below. If a fact is missing or disputed, say it is unconfirmed. Never invent employers, dates, achievements, features, ratings or download counts.',
    'For attendance and payroll, the project and timeline give different role titles. Describe the work without asserting a title.',
    'Never name, guess or confirm the current employer or its clients. Use only the general description below. Company focus areas do not establish personal WebRTC or security project experience.',
    'The timeline is newest first. Min-Colla ended before the Okta project. The current role’s start date is unspecified. Keep answers short.',
    answers.overview, answers.current, answers.okta,
    answers.experience, about.stats.eduValue, answers.strengths, answers.contact,
    answers.skills, 'Other tools: Git, VS Code, Eclipse, Microsoft Teams, Office.',
    ...projects.items.map(p => [p.title, p.period, p.desc, p.impact, p.stack.join(', ')].join(' | ')),
    ...skills.experience.map(e => [e.period, e.company, e.role, e.desc, e.tags.join(', ')].join(' | ')),
    'For app questions, use these facts and end with the literal path /products without punctuation or Markdown. The app is not publicly available yet.',
    answers.app,
  ].join('\n');
};

const getAIResponse = async (userText: string): Promise<string> => {
  const apiKey = process.env.GEMINI_API_KEY;
  const text = userText.trim().toLowerCase();
  const answers = chatContent.value.fallbackResponses;

  if (/^tell me about yourself[.!?]?$|^自己紹介(をお願いします|してください)?[。！？]?$/.test(text)) {
    return answers.overview;
  }

  // Use the approved description for employer questions, even when Gemini is available.
  if (/employer|company|where (do you|does he|does thant) work|勤務先|会社名|どこで働|どの会社/.test(text)) {
    return answers.current;
  }

  const localAnswer = () => {
    if (/kanji|flash\s*cards?|jlpt|flutter|google play|漢字|フラッシュカード/.test(text)) return answers.app;
    if (/min[- ]?colla|みんコラ/.test(text)) return answers.experience;
    if (/okta|requirements definition|basic design|要件定義|基本設計/.test(text)) return answers.okta;
    if (/current|latest|do now|working on|webrtc|cloud|現在|今の|今は|最新|現職|クラウド|今何|今どんな/.test(text)) return answers.current;
    if (/\b(apps?|mobile applications?|products?)\b|アプリ|プロダクト/.test(text)) return answers.app;
    if (/project|system|システム|実績/.test(text)) return answers.projects;
    if (/tech|stack|skill|技術|スタック/.test(text)) return answers.skills;
    if (/contact|連絡|問い合わせ/.test(text)) return answers.contact;
    if (/strength|strong|強み/.test(text)) return answers.strengths;
    if (/experience|summarize|about|career|work history|経歴|要約|職歴|経験/.test(text)) return answers.experience;
    return answers.default;
  };

  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return localAnswer();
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
    return response.text?.trim() || localAnswer();
  } catch (error) {
    console.error('Gemini API Error:', error);
    return localAnswer();
  }
};

function replyWords(answer: string) {
  // Preserve spaces, punctuation and links. Japanese words often have no spaces.
  const chunks = answer.match(/\s*\S+|\s+$/gu) ?? [];
  if (!/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(answer)) return chunks;

  const segmenter = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter('ja', { granularity: 'word' })
    : null;
  return chunks.flatMap(chunk => {
    if (chunk.trim() === '/products') return [chunk];
    return segmenter
      ? Array.from(segmenter.segment(chunk), part => part.segment)
      : Array.from(chunk);
  });
}

function skipReply(id: number) {
  if (id === typingId.value) finishTyping?.();
}

watch(reducedMotion, reduced => {
  if (reduced) finishTyping?.();
});

const sendMessage = async (text: string, quickReply?: string) => {
  if (!text.trim()) return;
  finishTyping?.();
  const started = performance.now();
  const reply = reactive<Message>({ id: nextId + 1, text: '', sender: 'ai', timestamp: new Date() });
  messages.value.push({ id: nextId, text, sender: 'user', timestamp: new Date() }, reply);
  nextId += 2;
  if (!quickReply) input.value = '';
  scrollToBottom();

  // Reserve the reply's position even if another request finishes first.
  let answer = '';
  if (!reducedMotion.value) {
    typingId.value = reply.id;
    finishTyping = () => {
      window.clearTimeout(typingTimer);
      typingId.value = null;
      finishTyping = undefined;
      reply.text = answer;
      scrollToBottom();
    };
  }

  answer = quickReply ?? await getAIResponse(text);
  if (typingId.value !== reply.id) {
    reply.text = answer;
    scrollToBottom();
    return;
  }

  const words = replyWords(answer);
  let index = 0;
  const reveal = () => {
    const word = words[index++];
    if (index >= words.length) {
      finishTyping?.();
      return;
    }
    reply.text += word;
    scrollToBottom();
    const delay = /[.!?。！？]$/.test(word) ? 165 : /[,、]$/.test(word) ? 115 : 70;
    typingTimer = window.setTimeout(reveal, delay);
  };
  typingTimer = window.setTimeout(reveal, Math.max(0, 600 - (performance.now() - started)));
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
  window.clearTimeout(typingTimer);
  typingId.value = null;
  window.removeEventListener('keydown', handleKeydown);
});
</script>

<style scoped>
.suggestions { scrollbar-width: none; }
.suggestions::-webkit-scrollbar { display: none; }
@media (prefers-reduced-motion: no-preference) {
  .typing-dot { animation: pulse-dot 850ms ease-in-out infinite; }
}
@keyframes pulse-dot {
  0%, 100% { opacity: 0.35; }
  45% { opacity: 1; }
}
</style>
