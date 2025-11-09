<template>
  <div class="container">
    <h1>{{ $t('page.title') }}</h1>
    <p class="description">
      {{ $t('page.description') }}
    </p>

    <div class="language-switcher">
      <h3>{{ $t('page.languageSwitcher.title') }}</h3>
      <div class="lang-buttons">
        <button
          @click="switchLocale('ja')"
          :class="{ active: locale === 'ja' }"
          class="lang-button"
        >
          {{ $t('common.languages.ja') }}
        </button>
        <button
          @click="switchLocale('en')"
          :class="{ active: locale === 'en' }"
          class="lang-button"
        >
          {{ $t('common.languages.en') }}
        </button>
        <button
          @click="switchLocale('zh-Hans')"
          :class="{ active: locale === 'zh-Hans' }"
          class="lang-button"
        >
          {{ $t('common.languages.zhHans') }}
        </button>
        <button
          @click="switchLocale('zh-Hant')"
          :class="{ active: locale === 'zh-Hant' }"
          class="lang-button"
        >
          {{ $t('common.languages.zhHant') }}
        </button>
      </div>
      <p class="lang-info">
        {{ $t('page.languageSwitcher.currentLanguage') }} <strong>{{ getLocaleName(locale) }}</strong>
        <br>
        {{ $t('page.languageSwitcher.fallbackLanguage') }} <strong>{{ $t('common.languages.en') }} (en)</strong>
      </p>
    </div>

    <div class="content-section">
      <h2>{{ $t('page.translationSamples.title') }}</h2>
      <div class="translation-samples">
        <div v-for="i in 2" :key="i" class="sample-item">
          <h4>{{ $t('page.translationSamples.fileLabel', { number: i }) }}</h4>
          <p>{{ $t(`file${i}_key1`) }}</p>
          <p>{{ $t(`file${i}_key10`) }}</p>
          <p>{{ $t(`file${i}_key25`) }}</p>
        </div>
      </div>
    </div>

    <div class="instructions">
      <h3>{{ $t('page.instructions.title') }}</h3>
      <ol>
        <li>{{ $t('page.instructions.step1') }}</li>
        <li>{{ $t('page.instructions.step2') }}</li>
        <li>{{ $t('page.instructions.step3') }}</li>
        <li>{{ $t('page.instructions.step4') }}</li>
        <li>{{ $t('page.instructions.step5') }}</li>
      </ol>
    </div>

    <div class="info-box">
      <h3>{{ $t('page.verificationPoints.title') }}</h3>
      <ul>
        <li>
          {{ $t('page.verificationPoints.point1') }}
        </li>
        <li>
          {{ $t('page.verificationPoints.point2') }}
        </li>
      </ul>
    </div>


  </div>
</template>

<script setup lang="ts">
const { locale, setLocale, t } = useI18n();

type Locale = typeof locale.value;

const switchLocale = async (newLocale: Locale) => {
  await setLocale(newLocale);
};

const getLocaleName = (localeCode: Locale) => {
  const localeNames: Record<Locale, string> = {
    'ja': t('common.languages.ja'),
    'en': t('common.languages.en'),
    'zh-Hans': t('common.languages.zhHans'),
    'zh-Hant': t('common.languages.zhHant')
  };
  return localeNames[localeCode] || localeCode;
};
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

h1 {
  color: #2c3e50;
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.description {
  color: #7f8c8d;
  font-size: 1.1rem;
  margin-bottom: 2rem;
}

.stat-card h3 {
  margin: 0 0 0.5rem 0;
  font-size: 0.9rem;
  opacity: 0.9;
}

.content-section {
  margin: 3rem 0;
}

h2 {
  color: #2c3e50;
  font-size: 1.8rem;
  margin-bottom: 1rem;
}

.translation-samples {
  display: grid;
  gap: 1rem;
}

.sample-item {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
  border-left: 4px solid #667eea;
}

.sample-item h4 {
  margin: 0 0 1rem 0;
  color: #667eea;
}

.sample-item p {
  margin: 0.5rem 0;
  color: #555;
  line-height: 1.6;
}

.info-box {
  background: #fff3cd;
  border: 1px solid #ffc107;
  border-radius: 8px;
  padding: 1.5rem;
  margin: 2rem 0;
}

.info-box h3 {
  color: #856404;
  margin-top: 0;
}

.info-box ul {
  margin: 0;
  padding-left: 1.5rem;
}

.info-box li {
  margin: 0.5rem 0;
  color: #856404;
}

.instructions {
  background: #d1ecf1;
  border: 1px solid #17a2b8;
  border-radius: 8px;
  padding: 1.5rem;
  margin: 2rem 0;
}

.instructions h3 {
  color: #0c5460;
  margin-top: 0;
}

.instructions ol {
  margin: 0;
  padding-left: 1.5rem;
}

.instructions li {
  margin: 0.75rem 0;
  color: #0c5460;
  line-height: 1.6;
}

strong {
  font-weight: 600;
}

.language-switcher {
  background: #e3f2fd;
  border: 1px solid #2196f3;
  border-radius: 8px;
  padding: 1.5rem;
  margin: 2rem 0;
}

.language-switcher h3 {
  color: #1565c0;
  margin-top: 0;
  margin-bottom: 1rem;
}

.lang-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1rem;
}

.lang-button {
  padding: 0.75rem 2rem;
  font-size: 1rem;
  border: 2px solid #2196f3;
  background: white;
  color: #2196f3;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  font-weight: 500;
}

.lang-button:hover {
  background: #e3f2fd;
}

.lang-button.active {
  background: #2196f3;
  color: white;
}

.lang-info {
  color: #1565c0;
  margin: 0;
  line-height: 1.8;
}
</style>
