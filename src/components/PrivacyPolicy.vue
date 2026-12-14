<script setup lang="ts">
import { useTheme } from '../composables/useTheme'

useTheme()
document.title = 'Privacy Policy — Kanji Flashcard'
document.querySelector('meta[name="description"]')?.setAttribute(
  'content', 'How Kanji Flashcard stores your study progress, settings and reminders on your device.'
)
</script>

<template>
  <main class="max-w-3xl mx-auto px-5 sm:px-6 py-12 md:py-16">
    <header class="mb-8">
      <h1 class="text-2xl sm:text-3xl font-display font-bold tracking-tight text-primary leading-snug">
        Privacy Policy — Kanji Flashcard
      </h1>
      <p class="section-kicker mt-3 mb-2">Effective date: 14 December 2026</p>
      <p class="text-secondary text-[15px]">Developer: Thant Zin Lin</p>
      <p class="text-secondary text-[15px]">Contact: <a class="text-primary underline underline-offset-4" href="mailto:support@thantzinlin.com">support@thantzinlin.com</a></p>
    </header>

    <article class="liquid-glass rounded-2xl p-6 sm:p-8 space-y-6 text-secondary text-[15px] leading-relaxed">
      <section>
        <h2>1. Overview</h2>
        <p>Kanji Flashcard is an offline Japanese Kanji study app developed by Thant Zin Lin. This policy explains what information the app handles and your choices.</p>
      </section>
      <section>
        <h2>2. Information we collect</h2>
        <p>We do not collect personal information ourselves. No account or sign-up is required. The app’s only third-party SDK is Google AdMob, which displays banner ads as described in section 4. Progress, review schedule, Weak list, settings and reminder preferences are stored only in the app's private storage on your device.</p>
      </section>
      <section>
        <h2>3. Notifications</h2>
        <p>Optional daily reminder is a local notification; no data leaves your device; disable in app settings or revoke permission anytime.</p>
      </section>
      <section>
        <h2>4. Advertising</h2>
        <p>Kanji Flashcard displays banner ads provided by Google AdMob. Google and its partners may process your device identifiers, IP address, and ad interaction data to serve and measure ads. The app requests your consent where required by law, including in the European Economic Area (EEA), the UK, Switzerland, and applicable US states. You can manage your choices in the app’s Ad privacy options.</p>
      </section>
      <section>
        <h2>5. Data retention and deletion</h2>
        <p>Data stays on your device; deleting the app or clearing storage removes it permanently; no server copy exists.</p>
      </section>
      <section>
        <h2>6. Children's privacy</h2>
        <p>General-audience study tool; we do not knowingly collect data from children.</p>
      </section>
      <section>
        <h2>7. External links</h2>
        <p>Licence/data-source links lead to third-party sites with their own privacy policies.</p>
      </section>
      <section>
        <h2>8. Changes</h2>
        <p>Updates take effect when posted here; the effective date will be revised.</p>
      </section>
      <section>
        <h2>9. Contact</h2>
        <p><a class="text-primary underline underline-offset-4" href="mailto:support@thantzinlin.com">support@thantzinlin.com</a></p>
      </section>
    </article>
  </main>
</template>

<style scoped>
@reference "../index.css";

h2 {
  @apply font-display font-bold text-lg mb-1;
  color: var(--text-primary);
}
</style>
