<script setup lang="ts">
import { inject, computed, ref } from 'vue';
import CardDetails from './CardDetails.vue';
import { translations } from '../composables/useLanguage';

const i18nContext = inject('i18n') as any;
const { t, lang } = i18nContext;

const selectedSkill = ref<string | null>(null);

const skillCategories = computed(() => [
  {
    title: t('skills.categories.languages'),
    skills: [
      { label: 'Vue.js', match: 'Vue.js' },
      { label: 'TypeScript', match: 'Vue.js' },
      { label: 'JavaScript', match: 'JavaScript' },
      { label: 'Node.js', match: 'Node.js' },
      { label: 'Express', match: 'Express' },
      { label: 'C# / ASP.NET', match: 'C#' },
      { label: 'Java / Spring Boot', match: 'Java' },
      { label: 'Xamarin.Android', match: 'Xamarin.Android' },
    ],
  },
  {
    title: t('skills.categories.databases'),
    skills: [
      { label: 'PostgreSQL', match: 'PostgreSQL' },
      { label: 'SQL Server', match: 'SQL Server' },
      { label: 'MySQL', match: 'MySQL' },
    ],
  },
  {
    title: t('skills.categories.iam'),
    skills: [
      { label: 'Okta', match: 'Okta' },
      { label: 'Okta Workflows', match: 'Okta Workflows' },
      { label: 'Active Directory', match: 'Active Directory' },
      { label: 'Entra ID', match: 'Entra ID' },
      { label: 'SAML / OIDC', match: 'Okta' },
      { label: 'CrowdStrike', match: 'CrowdStrike' },
      { label: 'Taegis ManagedXDR', match: 'Taegis ManagedXDR' },
    ],
  },
  {
    title: t('skills.categories.infra'),
    skills: [
      { label: 'Docker', match: 'Docker' },
      { label: 'PowerShell', match: 'C#' },
      { label: 'Windows 11', match: 'Windows 11' },
      { label: 'Microsoft Teams', match: 'Okta' },
      { label: 'Office (Word / Excel / PPT)', match: 'Okta' },
      { label: 'Git', match: 'Vue.js' },
      { label: 'VS Code', match: 'Vue.js' },
      { label: 'Eclipse', match: 'Java' },
    ],
  },
]);

const experience = computed(() => {
  return translations[lang.value as 'en' | 'jp'].skills.experience;
});

const toggleSkill = (label: string) => {
  selectedSkill.value = selectedSkill.value === label ? null : label;
};

const activeMatchKey = computed(() => {
  if (!selectedSkill.value) return null;
  for (const cat of skillCategories.value) {
    const found = cat.skills.find((s) => s.label === selectedSkill.value);
    if (found) return found.match;
  }
  return null;
});

const isExperienceHighlighted = (tags: string[]) => {
  if (!activeMatchKey.value) return false;
  return tags.some((tag) => tag.toLowerCase().includes(activeMatchKey.value!.toLowerCase()));
};
</script>

<template>
  <section class="py-12 md:py-16">
    <div class="max-w-6xl mx-auto px-5 sm:px-6">
      <div class="grid max-md:grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <!-- Interactive Technical Stack -->
        <div class="lg:col-span-5">
          <span class="section-kicker mb-2">03 // {{ t('skills.badge') }}</span>
          <h2 class="text-2xl sm:text-3xl font-display font-bold tracking-tight mb-1.5 text-primary">
            {{ t('skills.title') }}
          </h2>
          <p class="text-xs text-muted mb-5">
            {{ t('skills.skillHint') }}
          </p>

          <div class="space-y-3.5">
            <div
              v-for="category in skillCategories"
              :key="category.title"
              class="liquid-glass liquid-spotlight rounded-2xl p-4 sm:p-5"
            >
              <h3 class="text-[11px] font-mono uppercase tracking-wider text-muted mb-3">
                {{ category.title }}
              </h3>
              <div class="flex flex-wrap gap-1.5">
                <button
                  v-for="skill in category.skills"
                  :key="skill.label"
                  @click="toggleSkill(skill.label)"
                  class="max-md:max-w-full max-md:wrap-anywhere px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer border"
                  :class="
                    selectedSkill === skill.label
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-transparent shadow-sm'
                      : 'bg-white/60 dark:bg-white/[0.05] text-primary border-slate-900/[0.06] dark:border-white/[0.08] hover:border-slate-900/25 dark:hover:border-white/25'
                  "
                >
                  {{ skill.label }}
                </button>
              </div>
            </div>

            <button
              v-if="selectedSkill"
              @click="selectedSkill = null"
              class="text-xs font-mono text-secondary hover:text-primary hover:underline cursor-pointer"
            >
              × {{ t('skills.allSkillsLabel') }}
            </button>
          </div>
        </div>

        <!-- Career Timeline -->
        <div class="lg:col-span-7">
          <span class="section-kicker mb-2">04 // {{ t('skills.journeyBadge') }}</span>
          <h2 class="text-2xl sm:text-3xl font-display font-bold tracking-tight mb-6 text-primary">
            {{ t('skills.journeyTitle') }}
          </h2>

          <div class="space-y-3.5">
            <div
              v-for="(item, index) in experience"
              :key="item.company + item.period"
              class="relative pl-6 group"
            >
              <div
                v-if="index !== experience.length - 1"
                class="absolute left-[7px] top-6 bottom-[-16px] w-px bg-slate-300/80 dark:bg-white/10"
              ></div>

              <div
                class="absolute left-0 top-2.5 w-3.5 h-3.5 rounded-full border-2 bg-white dark:bg-slate-950 transition-all"
                :class="
                  isExperienceHighlighted(item.tags)
                    ? 'border-emerald-600 dark:border-emerald-400 scale-125'
                    : 'border-slate-800 dark:border-slate-300 group-hover:scale-110'
                "
              ></div>

              <div
                class="liquid-glass liquid-card-hover liquid-spotlight p-4 sm:p-5 rounded-2xl transition-all"
                :class="[
                  selectedSkill && !isExperienceHighlighted(item.tags) ? 'opacity-45' : 'opacity-100',
                  isExperienceHighlighted(item.tags) ? 'ring-1 ring-slate-900/25 dark:ring-white/30' : ''
                ]"
              >
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-2">
                  <div>
                    <h3 class="text-[15px] font-display font-semibold text-primary">
                      {{ item.role }}
                    </h3>
                    <div class="text-xs font-medium text-secondary">
                      {{ item.company }}
                    </div>
                  </div>
                  <span class="text-[11px] font-mono text-secondary bg-white/60 dark:bg-white/[0.05] border border-slate-900/[0.06] dark:border-white/[0.08] px-2.5 py-0.5 rounded-md self-start sm:self-center shrink-0">
                    {{ item.period }}
                  </span>
                </div>
                <CardDetails :summary="item.summary">
                  <p class="text-xs sm:text-[13px] text-secondary leading-relaxed mb-2.5">
                    {{ item.desc }}
                  </p>
                </CardDetails>
                <div class="flex flex-wrap gap-1.5">
                  <span
                    v-for="tag in item.tags"
                    :key="tag"
                    class="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/60 dark:bg-white/[0.04] text-muted border border-slate-900/[0.05] dark:border-white/[0.06]"
                  >
                    {{ tag }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
