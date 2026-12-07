<script setup>
useHead({
  title: '資訊中心 | Nuxt Starter',
  meta: [
    { name: 'description', content: '獲取最新的產品公告、技術文章分享與常見問答。持續學習與我們一同成長。' }
  ]
})

useSeoMeta({
  title: '資訊中心 | Nuxt Starter',
  description: '獲取最新的產品公告、技術文章分享與常見問答。持續學習與我們一同成長。',
  ogTitle: '資訊中心 | Nuxt Starter',
  ogDescription: '獲取最新的產品公告、技術文章分享與常見問答。持續學習與我們一同成長。'
})

// 分類狀態
const currentTab = ref('all')

const tabs = [
  { value: 'all', label: '全部消息' },
  { value: 'news', label: '產品公告' },
  { value: 'tech', label: '技術指南' },
  { value: 'company', label: '公司動態' }
]

// 模擬文章資料
const articles = [
  {
    id: 1,
    title: 'Nuxt 4 全新架構深度解析：迎接現代 Web 的下一代框架',
    excerpt: '探討 Nuxt 4 帶來的全新資料夾結構、更優異的效能優化，以及新版開發工具的革命性改進。',
    category: 'tech',
    categoryLabel: '技術指南',
    badgeColor: 'primary',
    date: '2026-05-28',
    readTime: '8 分鐘閱讀',
    coverGradient: 'from-emerald-400 via-teal-500 to-cyan-500'
  },
  {
    id: 2,
    title: '官方範本 Starter V4 版本正式發佈！全新 UI 體驗升級',
    excerpt: '我們自豪地宣布 Starter V4 正式上線。採用最新設計規範，整合深色模式與無障礙網頁設計標準。',
    category: 'news',
    categoryLabel: '產品公告',
    badgeColor: 'success',
    date: '2026-05-15',
    readTime: '4 分鐘閱讀',
    coverGradient: 'from-blue-400 via-indigo-500 to-purple-500'
  },
  {
    id: 3,
    title: '邁向綠色運算：我們將全面部署節能雲端服務',
    excerpt: '承諾環境永續發展！我們已將全線伺服器遷移至百分百綠色能源運行的雲端資料中心，降低碳足跡。',
    category: 'company',
    categoryLabel: '公司動態',
    badgeColor: 'warning',
    date: '2026-05-02',
    readTime: '5 分鐘閱讀',
    coverGradient: 'from-amber-400 via-orange-500 to-rose-500'
  },
  {
    id: 4,
    title: 'Vue 3 與 TypeScript 的極致開發體驗實踐指南',
    excerpt: '分享如何在大型專案中完美整合 TypeScript，提升型別安全度，並寫出極具擴展性的乾淨程式碼。',
    category: 'tech',
    categoryLabel: '技術指南',
    badgeColor: 'primary',
    date: '2026-04-20',
    readTime: '12 分鐘閱讀',
    coverGradient: 'from-fuchsia-400 via-pink-500 to-rose-500'
  },
  {
    id: 5,
    title: '打造流暢 UI/UX：微互動 (Micro-interactions) 的魔力',
    excerpt: '微小的互動往往決定了產品的成敗。了解如何透過適度的動畫與回饋讓你的網頁應用生動活潑。',
    category: 'tech',
    categoryLabel: '技術指南',
    badgeColor: 'primary',
    date: '2026-04-10',
    readTime: '6 分鐘閱讀',
    coverGradient: 'from-violet-400 via-purple-500 to-indigo-500'
  },
  {
    id: 6,
    title: '招賢納士！我們正在尋找熱愛創新技術的優秀人才',
    excerpt: '如果你對 Vue/Nuxt 技術有狂熱、熱愛解決具挑戰性的工程難題，歡迎加入我們快速成長的團隊！',
    category: 'company',
    categoryLabel: '公司動態',
    badgeColor: 'warning',
    date: '2026-03-25',
    readTime: '3 分鐘閱讀',
    coverGradient: 'from-sky-400 via-blue-500 to-indigo-500'
  }
]

// 依 Tab 篩選文章
const filteredArticles = computed(() => {
  if (currentTab.value === 'all') return articles
  return articles.filter(a => a.category === currentTab.value)
})

// FAQ 資料
const faqs = [
  {
    label: '這是什麼樣的專案模版？',
    content: '這是一個基於最新 Nuxt 4 與 Nuxt UI 建構的現代化專案模版，具備生產環境就緒的 ESLint、TypeScript 與 Tailwind CSS 整合。',
    icon: 'i-lucide-help-circle'
  },
  {
    label: '如何切換深色與淺色模式？',
    content: '導覽列右側設有專屬的色彩模式切換按鈕，點擊即可在淺色與深色模式之間切換，頁面色彩與對比度將會完美調整。',
    icon: 'i-lucide-sun'
  },
  {
    label: '專案支援行動版響應式網頁設計 (RWD) 嗎？',
    content: '是的，完全支援。所有元件與頁面皆已採用 Tailwind CSS 響應式斷點進行設計，無論是手機、平板還是桌機都能享有極佳的瀏覽體驗。',
    icon: 'i-lucide-smartphone'
  },
  {
    label: '如果我想自訂元件的配色與主題該怎麼做？',
    content: '您可以透過修改 `app.config.ts` 或 Tailwind 的設定檔，自訂色彩系統、主色調 (Primary Color) 以及字體樣式。詳情請參考 Nuxt UI 官方文件。',
    icon: 'i-lucide-palette'
  }
]
</script>

<template>
  <div class="relative overflow-hidden py-12 md:py-24">
    <!-- 背景裝飾漸變 -->
    <div class="absolute -top-40 -left-40 w-96 h-96 bg-primary-400/5 rounded-full blur-3xl pointer-events-none" />
    <div class="absolute -bottom-40 -right-40 w-96 h-96 bg-sky-400/5 rounded-full blur-3xl pointer-events-none" />

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- 1. 頁面標題區塊 -->
      <section class="text-center mb-16">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 mb-6 border border-emerald-200/50 dark:border-emerald-800/30">
          <UIcon
            name="i-lucide-book-open"
            class="w-3.5 h-3.5"
          />
          最新資訊
        </span>
        <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
          資訊中心與動態分享
        </h1>
        <p class="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          為您提供最前沿的技術分享、產品更新以及公司最新公告，陪伴您在科技時代持續成長。
        </p>
      </section>

      <!-- 2. 分類篩選 Tab -->
      <nav
        class="flex justify-center gap-2 mb-12 overflow-x-auto pb-2 scrollbar-none"
        aria-label="分類篩選"
      >
        <button
          v-for="tab in tabs"
          :key="tab.value"
          :class="[
            'px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 whitespace-nowrap cursor-pointer',
            currentTab === tab.value
              ? 'bg-primary-600 text-white shadow-md shadow-primary-500/20 scale-105'
              : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 border border-gray-100 dark:border-gray-800'
          ]"
          @click="currentTab = tab.value"
        >
          {{ tab.label }}
        </button>
      </nav>

      <!-- 3. 文章網格區塊 -->
      <section class="mb-24">
        <div
          v-if="filteredArticles.length === 0"
          class="text-center py-20 bg-white dark:bg-gray-900/50 rounded-2xl border border-gray-100 dark:border-gray-800"
        >
          <UIcon
            name="i-lucide-inbox"
            class="w-12 h-12 text-gray-400 mx-auto mb-4"
          />
          <p class="text-gray-500 dark:text-gray-400">
            目前沒有此分類的文章。
          </p>
        </div>

        <div
          v-else
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <article
            v-for="art in filteredArticles"
            :key="art.id"
            class="group flex flex-col bg-white dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary-500/5 hover:border-primary-500/20"
          >
            <!-- 漸變文章封面 -->
            <div :class="`relative h-44 bg-gradient-to-br ${art.coverGradient} flex items-center justify-center p-6 text-white text-center font-bold tracking-wide overflow-hidden`">
              <!-- 抽象裝飾條紋 -->
              <div class="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-white/10 blur-xl group-hover:scale-125 transition-transform duration-500" />
              <span class="text-lg leading-snug drop-shadow-md select-none line-clamp-2 px-4">{{ art.title }}</span>
            </div>

            <!-- 文章內容 -->
            <div class="p-6 flex-1 flex flex-col">
              <div class="flex items-center gap-3 mb-4">
                <span class="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 border border-primary-100 dark:border-primary-900/40">
                  {{ art.categoryLabel }}
                </span>
                <span class="text-xs text-gray-400 flex items-center gap-1">
                  <UIcon
                    name="i-lucide-clock"
                    class="w-3.5 h-3.5"
                  />
                  {{ art.readTime }}
                </span>
              </div>

              <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                {{ art.title }}
              </h2>

              <p class="text-sm text-gray-500 dark:text-gray-400 line-clamp-3 leading-relaxed mb-6 flex-1">
                {{ art.excerpt }}
              </p>

              <div class="pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <span class="text-xs text-gray-400">{{ art.date }}</span>
                <UButton
                  variant="link"
                  color="primary"
                  label="閱讀更多"
                  trailing-icon="i-lucide-arrow-right"
                  size="xs"
                  class="font-semibold group-hover:translate-x-1 transition-transform duration-200"
                />
              </div>
            </div>
          </article>
        </div>
      </section>

      <!-- 4. FAQ 常見問答區塊 -->
      <section class="max-w-3xl mx-auto mb-12">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            常見問答 FAQ
          </h2>
          <p class="text-gray-500 dark:text-gray-400">
            遇到疑問了嗎？這裡有最常見的問題與解答，希望能為您解惑。
          </p>
          <div class="w-12 h-1 bg-gradient-to-r from-primary-500 to-sky-500 mx-auto rounded-full mt-4" />
        </div>

        <div class="bg-white dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 shadow-sm">
          <UAccordion
            :items="faqs"
            class="w-full"
            variant="ghost"
          >
            <template #body="{ item }">
              <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed py-3 pl-2">
                {{ item.content }}
              </p>
            </template>
          </UAccordion>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
/* 隱藏滾動條 */
.scrollbar-none::-webkit-scrollbar {
  display: none;
}
.scrollbar-none {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
