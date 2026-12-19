<script setup lang="ts">
import { inject, computed, ref, onMounted, onUnmounted } from 'vue';
import {
  ArrowUpRight,
  Layers,
  Shield,
  Factory,
  Wallet,
  Cpu,
  Globe,
  X,
  ArrowRight,
  CheckCircle2,
  Monitor,
  Server,
  Database,
} from 'lucide-vue-next';
import { translations, type SystemProject, type ProjectCategory } from '../composables/useLanguage';
import { useMediaQuery } from '@vueuse/core';
import CardDetails from './CardDetails.vue';
import { useSelectedProject } from '../composables/useSelectedProject';

const i18nContext = inject('i18n') as any;
const { t, lang } = i18nContext;

const { selectedProjectId, openProjectModal, closeProjectModal } = useSelectedProject();

const isMobile = useMediaQuery('(width < 48rem)');
const activeCategory = ref<ProjectCategory>('all');
const categories: ProjectCategory[] = ['all', 'japan', 'enterprise', 'automation'];

const allProjects = computed<SystemProject[]>(() => {
  return translations[lang.value as 'en' | 'jp'].projects.items;
});

const filteredProjects = computed<SystemProject[]>(() => {
  if (activeCategory.value === 'all') return allProjects.value;
  return allProjects.value.filter((p) => p.category === activeCategory.value);
});

const activeProject = computed<SystemProject | null>(() => {
  if (!selectedProjectId.value) return null;
  return allProjects.value.find((p) => p.id === selectedProjectId.value) ?? null;
});

const iconMap = {
  layers: Layers,
  shield: Shield,
  factory: Factory,
  wallet: Wallet,
  cpu: Cpu,
  globe: Globe,
} as const;

const handleKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && selectedProjectId.value) {
    closeProjectModal();
  }
};

onMounted(() => {
  window.addEventListener('keydown', handleKey);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKey);
});
</script>

<template>
  <section class="py-12 md:py-16">
    <div class="max-w-6xl mx-auto px-5 sm:px-6">
      <!-- Header + Segmented Liquid Glass Filter -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between mb-7 gap-5">
        <div class="max-w-xl">
          <span class="section-kicker mb-2">02 // {{ t('projects.badge') }}</span>
          <h2 class="text-2xl sm:text-3xl font-display font-bold tracking-tight mb-2 text-primary">
            {{ t('projects.title') }}
          </h2>
          <p class="text-sm sm:text-[15px] text-secondary">
            {{ t('projects.desc') }}
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3 justify-between lg:justify-end">
          <div class="liquid-pill p-1 rounded-xl flex max-md:flex-wrap items-center gap-1">
            <button
              v-for="cat in categories"
              :key="cat"
              @click="activeCategory = cat"
              class="px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer"
              :class="
                activeCategory === cat
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-sm'
                  : 'text-secondary hover:text-primary'
              "
            >
              {{ t(`projects.filters.${cat}`) }}
            </button>
          </div>

          <a
            href="https://github.com/thantzin-tz"
            target="_blank"
            rel="noopener noreferrer"
            class="group inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-secondary hover:text-primary transition-colors shrink-0"
          >
            <span>{{ t('projects.viewAll') }}</span>
            <ArrowUpRight :size="14" class="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>

      <!-- Liquid Glass System Cards -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        <article
          v-for="project in filteredProjects"
          :key="project.id"
          @click="openProjectModal(project.id)"
          :role="isMobile ? undefined : 'button'"
          :tabindex="isMobile ? undefined : 0"
          @keydown.enter.self="openProjectModal(project.id)"
          @keydown.space.self.prevent="openProjectModal(project.id)"
          class="group liquid-glass liquid-card-hover liquid-spotlight rounded-2xl p-5 flex flex-col justify-between cursor-pointer text-left"
        >
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <div class="flex items-center gap-2 min-w-0">
                <div class="w-8 h-8 rounded-xl bg-slate-900/[0.06] dark:bg-white/[0.08] text-slate-800 dark:text-slate-200 flex items-center justify-center shrink-0">
                  <component :is="iconMap[project.icon]" :size="15" />
                </div>
                <span class="text-[11px] font-mono text-muted max-md:wrap-anywhere md:truncate">
                  {{ project.domain }}
                </span>
              </div>
              <span class="text-[10px] font-mono text-secondary bg-white/60 dark:bg-white/[0.05] border border-slate-900/[0.06] dark:border-white/[0.08] px-2 py-0.5 rounded-md shrink-0">
                {{ project.period }}
              </span>
            </div>

            <h3 class="text-[15px] sm:text-base font-display font-semibold text-primary leading-snug mb-1.5">
              <button v-if="isMobile" type="button" class="text-left cursor-pointer">
                {{ project.title }}
              </button>
              <template v-else>{{ project.title }}</template>
            </h3>
            <p class="text-xs sm:text-[13px] text-secondary leading-relaxed md:mb-3">
              {{ project.desc }}
            </p>

            <CardDetails>
              <div class="text-xs text-secondary bg-white/50 dark:bg-white/[0.03] border border-slate-900/[0.05] dark:border-white/[0.06] rounded-xl px-3 py-2 mb-4 leading-relaxed">
                <span class="font-mono text-[10px] uppercase tracking-wider text-primary font-semibold mr-1.5">
                  {{ t('projects.impactLabel') }}:
                </span>
                {{ project.impact }}
              </div>
            </CardDetails>
          </div>

          <div class="pt-3 border-t border-slate-900/[0.06] dark:border-white/[0.07] flex items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5">
              <span
                v-for="tech in project.stack"
                :key="tech"
                class="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/60 dark:bg-white/[0.05] text-secondary border border-slate-900/[0.06] dark:border-white/[0.07]"
              >
                {{ tech }}
              </span>
            </div>
            <span class="text-[11px] font-mono text-secondary group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0 inline-flex items-center">
              <ArrowRight :size="13" />
            </span>
          </div>
        </article>
      </div>
    </div>

    <!-- Formal Liquid Glass Case Study & Architecture Modal -->
    <teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="activeProject"
          class="fixed inset-0 z-[2147483642] flex items-center justify-center p-4 bg-slate-950/35 dark:bg-black/65 backdrop-blur-sm"
          @click.self="closeProjectModal"
        >
          <div class="w-full max-w-2xl liquid-modal rounded-3xl p-6 sm:p-7 max-h-[86vh] overflow-y-auto">
            <div class="flex items-start justify-between gap-4 mb-5">
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 rounded-xl bg-slate-900/[0.06] dark:bg-white/[0.08] text-slate-800 dark:text-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                  <component :is="iconMap[activeProject.icon]" :size="19" />
                </div>
                <div>
                  <div class="flex flex-wrap items-center gap-2 mb-1">
                    <span class="text-[11px] font-mono text-secondary">{{ activeProject.domain }}</span>
                    <span class="text-muted">·</span>
                    <span class="text-[11px] font-mono text-muted">{{ activeProject.period }}</span>
                  </div>
                  <h3 class="text-lg sm:text-xl font-display font-bold text-primary">
                    {{ activeProject.title }}
                  </h3>
                  <p class="text-xs font-mono text-muted mt-0.5">
                    {{ t('projects.roleLabel') }}: {{ activeProject.role }}
                  </p>
                </div>
              </div>

              <button
                @click="closeProjectModal"
                class="p-2 rounded-xl liquid-pill text-secondary hover:text-primary cursor-pointer shrink-0"
                :aria-label="t('projects.closeModal')"
              >
                <X :size="17" />
              </button>
            </div>

            <p class="text-sm text-secondary leading-relaxed mb-5">
              {{ activeProject.desc }}
            </p>

            <!-- 3-Tier Architecture -->
            <div v-if="activeProject.architecture" class="mb-5">
              <div class="text-[11px] font-mono uppercase tracking-wider text-muted mb-2.5">
                {{ t('projects.archTitle') }}
              </div>
              <div class="grid sm:grid-cols-3 gap-2.5">
                <div class="rounded-2xl bg-white/60 dark:bg-white/[0.04] border border-slate-900/[0.07] dark:border-white/[0.08] p-3.5">
                  <div class="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-muted mb-1">
                    <Monitor :size="12" />
                    <span>{{ t('projects.clientTier') }}</span>
                  </div>
                  <div class="text-xs sm:text-[13px] font-semibold text-primary">
                    {{ activeProject.architecture.client }}
                  </div>
                </div>

                <div class="rounded-2xl bg-white/60 dark:bg-white/[0.04] border border-slate-900/[0.07] dark:border-white/[0.08] p-3.5">
                  <div class="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-muted mb-1">
                    <Server :size="12" />
                    <span>{{ t('projects.serverTier') }}</span>
                  </div>
                  <div class="text-xs sm:text-[13px] font-semibold text-primary">
                    {{ activeProject.architecture.server }}
                  </div>
                </div>

                <div class="rounded-2xl bg-white/60 dark:bg-white/[0.04] border border-slate-900/[0.07] dark:border-white/[0.08] p-3.5">
                  <div class="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-muted mb-1">
                    <Database :size="12" />
                    <span>{{ t('projects.dataTier') }}</span>
                  </div>
                  <div class="text-xs sm:text-[13px] font-semibold text-primary">
                    {{ activeProject.architecture.data }}
                  </div>
                </div>
              </div>
            </div>

            <!-- Contributions -->
            <div v-if="activeProject.highlights?.length" class="mb-5">
              <div class="text-[11px] font-mono uppercase tracking-wider text-muted mb-2.5">
                {{ t('projects.highlightsTitle') }}
              </div>
              <ul class="space-y-2">
                <li
                  v-for="item in activeProject.highlights"
                  :key="item"
                  class="flex items-start gap-2.5 text-xs sm:text-[13px] text-secondary leading-relaxed"
                >
                  <CheckCircle2 :size="15" class="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>

            <!-- Challenge Solved -->
            <div v-if="activeProject.challenge" class="rounded-2xl bg-slate-900/[0.04] dark:bg-white/[0.04] border border-slate-900/[0.07] dark:border-white/[0.08] p-4 mb-5">
              <div class="text-[10px] font-mono uppercase tracking-wider text-muted font-semibold mb-1">
                {{ t('projects.challengeTitle') }}
              </div>
              <p class="text-xs sm:text-[13px] text-primary leading-relaxed">
                {{ activeProject.challenge }}
              </p>
            </div>

            <!-- Stack Footer -->
            <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-900/[0.07] dark:border-white/[0.08]">
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="tech in activeProject.stack"
                  :key="tech"
                  class="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/60 dark:bg-white/[0.06] text-primary border border-slate-900/[0.06] dark:border-white/[0.08]"
                >
                  {{ tech }}
                </span>
              </div>
              <button
                @click="closeProjectModal"
                class="px-4 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-semibold cursor-pointer"
              >
                {{ t('projects.closeModal') }}
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </teleport>
  </section>
</template>
