<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted, inject, nextTick } from 'vue';
import {
  Search,
  Compass,
  Layers,
  Sun,
  Moon,
  Globe,
  Copy,
  Download,
  MessageSquare,
  CornerDownLeft,
  X,
} from 'lucide-vue-next';
import { useCommandPalette } from '../composables/useCommandPalette';
import { useSelectedProject } from '../composables/useSelectedProject';
import { useChat } from '../composables/useAiChat';
import { useToast } from '../composables/useToast';
import { translations } from '../composables/useLanguage';
import { copyToClipboard, downloadCV } from '../utils/actions';

const { isDark, toggleTheme } = inject('theme') as any;
const { lang, t, toggleLanguage } = inject('i18n') as any;

const { isPaletteOpen, closePalette, togglePalette } = useCommandPalette();
const { openProjectModal } = useSelectedProject();
const { openChat } = useChat();
const { showToast } = useToast();

const query = ref('');
const activeIndex = ref(0);
const searchInputRef = ref<HTMLInputElement | null>(null);

interface PaletteCommand {
  id: string;
  group: 'navigate' | 'systems' | 'actions';
  label: string;
  subtitle?: string;
  keywords?: string[];
  icon: any;
  run: () => void;
}

const commands = computed<PaletteCommand[]>(() => {
  const projectItems = translations[lang.value as 'en' | 'jp'].projects.items;

  const navCmds: PaletteCommand[] = [
    { id: 'nav-home', group: 'navigate', label: t('nav.home'), subtitle: '#home', icon: Compass, run: () => scrollToSection('#home') },
    { id: 'nav-about', group: 'navigate', label: t('nav.about'), subtitle: '#about', icon: Compass, run: () => scrollToSection('#about') },
    { id: 'nav-projects', group: 'navigate', label: t('nav.projects'), subtitle: '#projects', icon: Compass, run: () => scrollToSection('#projects') },
    { id: 'nav-skills', group: 'navigate', label: t('nav.skills'), subtitle: '#skills', icon: Compass, run: () => scrollToSection('#skills') },
    { id: 'nav-contact', group: 'navigate', label: t('nav.contact'), subtitle: '#contact', icon: Compass, run: () => scrollToSection('#contact') },
    { id: 'nav-products', group: 'navigate', label: t('nav.products'), subtitle: '/products', keywords: ['apps', 'kanji'], icon: Compass, run: () => window.location.assign('/products') },
  ];

  const systemCmds: PaletteCommand[] = projectItems.map((item) => ({
    id: `sys-${item.id}`,
    group: 'systems',
    label: item.title,
    subtitle: item.domain,
    icon: Layers,
    run: () => {
      scrollToSection('#projects');
      setTimeout(() => openProjectModal(item.id), 180);
    },
  }));

  const actionCmds: PaletteCommand[] = [
    {
      id: 'act-copy-email',
      group: 'actions',
      label: t('palette.copyEmail'),
      subtitle: 'contact@thantzinlin.com',
      icon: Copy,
      run: async () => {
        const email = 'contact@thantzinlin.com';
        const ok = await copyToClipboard(email);
        showToast(ok ? t('hero.emailCopied') : email);
      },
    },
    {
      id: 'act-cv',
      group: 'actions',
      label: t('palette.downloadCv'),
      subtitle: 'Thant-Zin-Lin-CV.pdf',
      icon: Download,
      run: () => downloadCV(),
    },
    {
      id: 'act-theme',
      group: 'actions',
      label: t('palette.toggleTheme'),
      subtitle: isDark.value ? 'Dark → Light' : 'Light → Dark',
      icon: isDark.value ? Sun : Moon,
      run: () => toggleTheme(),
    },
    {
      id: 'act-lang',
      group: 'actions',
      label: t('palette.toggleLang'),
      subtitle: lang.value === 'en' ? 'EN → 日本語' : 'JP → English',
      icon: Globe,
      run: () => toggleLanguage(),
    },
    {
      id: 'act-ai',
      group: 'actions',
      label: t('palette.openAi'),
      subtitle: t('chat.title'),
      icon: MessageSquare,
      run: () => openChat(),
    },
  ];

  return [...navCmds, ...systemCmds, ...actionCmds];
});

const filteredCommands = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return commands.value;
  return commands.value.filter(
    (c) =>
      c.label.toLowerCase().includes(q) ||
      (c.subtitle && c.subtitle.toLowerCase().includes(q)) ||
      c.keywords?.some((keyword) => keyword.toLowerCase().includes(q))
  );
});

const groupedCommands = computed(() => {
  const groups: { key: 'navigate' | 'systems' | 'actions'; title: string; items: PaletteCommand[] }[] = [
    { key: 'navigate', title: t('palette.navigate'), items: [] },
    { key: 'systems', title: t('palette.systems'), items: [] },
    { key: 'actions', title: t('palette.actions'), items: [] },
  ];

  for (const cmd of filteredCommands.value) {
    const grp = groups.find((g) => g.key === cmd.group);
    if (grp) grp.items.push(cmd);
  }
  return groups.filter((g) => g.items.length > 0);
});

const scrollToSection = (href: string) => {
  const target = document.querySelector(href);
  if (target) target.scrollIntoView({ behavior: 'smooth' });
};

const executeCommand = (cmd: PaletteCommand) => {
  closePalette();
  cmd.run();
};

const handleKeydown = (e: KeyboardEvent) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    togglePalette();
    return;
  }

  if (!isPaletteOpen.value) return;

  if (e.key === 'Escape') {
    e.preventDefault();
    closePalette();
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (filteredCommands.value.length > 0) {
      activeIndex.value = (activeIndex.value + 1) % filteredCommands.value.length;
    }
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (filteredCommands.value.length > 0) {
      activeIndex.value =
        (activeIndex.value - 1 + filteredCommands.value.length) % filteredCommands.value.length;
    }
  } else if (e.key === 'Enter') {
    e.preventDefault();
    const cmd = filteredCommands.value[activeIndex.value];
    if (cmd) executeCommand(cmd);
  }
};

watch(query, () => {
  activeIndex.value = 0;
});

watch(isPaletteOpen, async (open) => {
  if (open) {
    query.value = '';
    activeIndex.value = 0;
    await nextTick();
    searchInputRef.value?.focus();
  }
});

const getFlatIndex = (id: string) => filteredCommands.value.findIndex((c) => c.id === id);

onMounted(() => {
  window.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
});
</script>

<template>
  <teleport to="body">
    <Transition
      enter-active-class="max-md:motion-reduce:transition-none transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="max-md:motion-reduce:transition-none transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isPaletteOpen"
        class="fixed inset-0 z-[2147483640] flex items-start justify-center pt-[12vh] px-4 mobile-backdrop max-md:z-[2147483646]"
        @click.self="closePalette"
      >
        <div class="w-full max-w-lg liquid-modal rounded-2xl overflow-hidden">
          <div class="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200/70 dark:border-white/10">
            <Search :size="17" class="text-secondary shrink-0" />
            <input
              ref="searchInputRef"
              v-model="query"
              type="text"
              :placeholder="t('palette.placeholder')"
              class="flex-1 bg-transparent text-sm text-primary outline-none"
            />
            <button
              @click="closePalette"
              class="p-1 rounded-lg text-muted hover:text-primary transition-colors cursor-pointer"
              aria-label="Close palette"
            >
              <X :size="16" />
            </button>
          </div>

          <!-- Command List -->
          <div class="max-h-[54vh] overflow-y-auto p-2 space-y-3">
            <div v-if="groupedCommands.length === 0" class="py-10 text-center text-xs text-muted">
              {{ t('palette.empty') }}
            </div>

            <div v-for="group in groupedCommands" :key="group.key">
              <div class="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-muted">
                {{ group.title }}
              </div>
              <div class="space-y-0.5">
                <button
                  v-for="cmd in group.items"
                  :key="cmd.id"
                  @click="executeCommand(cmd)"
                  @mouseenter="activeIndex = getFlatIndex(cmd.id)"
                  class="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left transition-colors cursor-pointer"
                  :class="
                    activeIndex === getFlatIndex(cmd.id)
                      ? 'bg-slate-900/10 dark:bg-white/10 text-primary'
                      : 'text-secondary hover:bg-slate-200/40 dark:hover:bg-white/[0.04]'
                  "
                >
                  <div class="flex items-center gap-2.5 min-w-0">
                    <component
                      :is="cmd.icon"
                      :size="15"
                      :class="
                        activeIndex === getFlatIndex(cmd.id)
                          ? 'text-primary'
                          : 'text-muted'
                      "
                      class="shrink-0"
                    />
                    <span class="text-xs sm:text-[13px] font-medium truncate text-primary">
                      {{ cmd.label }}
                    </span>
                  </div>
                  <div class="flex items-center gap-2 shrink-0">
                    <span v-if="cmd.subtitle" class="text-[11px] font-mono text-muted hidden sm:inline">
                      {{ cmd.subtitle }}
                    </span>
                    <CornerDownLeft
                      v-if="activeIndex === getFlatIndex(cmd.id)"
                      :size="13"
                      class="text-primary"
                    />
                  </div>
                </button>
              </div>
            </div>
          </div>

          <!-- Footer Hint -->
          <div class="px-4 py-2.5 border-t border-slate-200/70 dark:border-white/10 text-[10px] font-mono text-muted flex items-center justify-between">
            <span>{{ t('palette.shortcutHint') }}</span>
            <span>TZL // ⌘K</span>
          </div>
        </div>
      </div>
    </Transition>
  </teleport>
</template>
