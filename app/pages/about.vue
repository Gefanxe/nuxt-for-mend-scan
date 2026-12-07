<script setup>
useHead({
  title: '關於我們 | Nuxt Starter',
  meta: [
    { name: 'description', content: '探索我們的故事、核心願景與卓越團隊。我們致力於利用創新技術打造無與倫比的數位體驗。' }
  ]
})

useSeoMeta({
  title: '關於我們 | Nuxt Starter',
  description: '探索我們的故事、核心願景與卓越團隊。我們致力於利用創新技術打造無與倫比的數位體驗。',
  ogTitle: '關於我們 | Nuxt Starter',
  ogDescription: '探索我們的故事、核心願景與卓越團隊。我們致力於利用創新技術打造無與倫比的數位體驗。'
})

const values = [
  {
    icon: 'i-lucide-lightbulb',
    title: '持續創新',
    description: '我們不斷探索技術邊界，化繁為簡，為用戶提供最前沿的數位解決方案。',
    color: 'from-amber-500 to-orange-600'
  },
  {
    icon: 'i-lucide-shield-check',
    title: '信任與誠信',
    description: '誠信是我們的基石。我們珍視每一位客戶的託付，以最高標準要求產品品質。',
    color: 'from-blue-500 to-indigo-600'
  },
  {
    icon: 'i-lucide-zap',
    title: '卓越效能',
    description: '追求極致速度與極佳體驗，無論在網頁載入速度或操作流暢度，均不妥協。',
    color: 'from-emerald-500 to-teal-600'
  },
  {
    icon: 'i-lucide-users-2',
    title: '團隊協作',
    description: '多元化背景的專業人才在此凝聚，互相激發靈感，共同實現偉大的產品願景。',
    color: 'from-rose-500 to-pink-600'
  }
]

const team = [
  {
    name: '林小東 (Dong)',
    role: '創辦人 & 執行長',
    bio: '擁有超過 10 年軟體工程經驗，熱衷於精益創業與敏捷開發。',
    avatar: 'bg-gradient-to-tr from-violet-500 via-purple-500 to-blue-500',
    avatarChar: 'D'
  },
  {
    name: '陳美玲 (May)',
    role: '首席產品設計師',
    bio: '專注於使用者經驗設計 (UX)，堅信好的設計能讓世界更美好。',
    avatar: 'bg-gradient-to-tr from-rose-500 via-pink-500 to-orange-500',
    avatarChar: 'M'
  },
  {
    name: '張家豪 (Kevin)',
    role: '技術總監',
    bio: '全端開發專家，對 Nuxt 生態系及雲端原生架構有深刻理解。',
    avatar: 'bg-gradient-to-tr from-emerald-500 via-teal-500 to-cyan-500',
    avatarChar: 'K'
  },
  {
    name: '許雅婷 (Abby)',
    role: '行銷與運營主管',
    bio: '善於數據分析與品牌定位，將產品價值精準傳遞給全球用戶。',
    avatar: 'bg-gradient-to-tr from-amber-500 via-yellow-500 to-orange-500',
    avatarChar: 'A'
  }
]
</script>

<template>
  <div class="relative overflow-hidden py-12 md:py-24">
    <!-- 背景裝飾性漸變球 -->
    <div class="absolute -top-40 -right-40 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl pointer-events-none" />
    <div class="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- 1. Hero 區塊 -->
      <section class="text-center mb-20 md:mb-32">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 mb-6 border border-primary-200/50 dark:border-primary-800/30">
          <UIcon
            name="i-lucide-sparkles"
            class="w-3.5 h-3.5"
          />
          探索我們
        </span>
        <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6 leading-tight">
          用技術與創意，<br class="hidden sm:inline">
          打造
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-emerald-500 to-sky-500">
            無與倫比
          </span>
          的數位體驗
        </h1>
        <p class="text-lg md:text-xl text-gray-500 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
          我們是一個熱愛技術與美學的團隊。秉持著創新、效能與卓越體驗的理念，我們提供世界級的網頁應用，協助企業與個人在數位浪潮中脫穎而出。
        </p>
      </section>

      <!-- 2. 核心價值區塊 -->
      <section class="mb-24 md:mb-36">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            我們秉持的核心價值
          </h2>
          <div class="w-12 h-1 bg-gradient-to-r from-primary-500 to-emerald-500 mx-auto rounded-full" />
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div
            v-for="(val, idx) in values"
            :key="idx"
            class="group relative bg-white dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary-500/5 dark:hover:border-primary-500/20"
          >
            <!-- 背景微發光效果 -->
            <div class="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-primary-500/0 group-hover:from-primary-500/5 group-hover:to-emerald-500/5 rounded-2xl transition-all duration-500 pointer-events-none" />

            <div :class="`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${val.color} text-white mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`">
              <UIcon
                :name="val.icon"
                class="w-6 h-6"
              />
            </div>

            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
              {{ val.title }}
            </h3>
            <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              {{ val.description }}
            </p>
          </div>
        </div>
      </section>

      <!-- 3. 團隊成員展示區塊 -->
      <section class="mb-12">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            遇見我們的專業團隊
          </h2>
          <p class="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            集結各領域的菁英，為了共同的卓越目標努力不懈，成就每一次的不凡。
          </p>
          <div class="w-12 h-1 bg-gradient-to-r from-emerald-500 to-sky-500 mx-auto rounded-full mt-4" />
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div
            v-for="(member, idx) in team"
            :key="idx"
            class="group bg-white dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-emerald-500/20"
          >
            <!-- 頭像區塊 -->
            <div class="relative h-48 flex items-center justify-center overflow-hidden bg-gray-50 dark:bg-gray-950">
              <!-- 漸變頭像背景 -->
              <div :class="`w-24 h-24 rounded-full flex items-center justify-center ${member.avatar} text-white text-3xl font-extrabold shadow-md transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`">
                {{ member.avatarChar }}
              </div>
              <!-- 動態覆蓋光暈 -->
              <div class="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>

            <!-- 資訊區塊 -->
            <div class="p-6">
              <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-emerald-500 transition-colors">
                {{ member.name }}
              </h3>
              <p class="text-xs font-semibold text-primary-600 dark:text-primary-400 mb-4 tracking-wider uppercase">
                {{ member.role }}
              </p>
              <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4">
                {{ member.bio }}
              </p>

              <!-- 社群圖標 (純視覺) -->
              <div class="flex items-center gap-3">
                <UButton
                  icon="i-simple-icons-github"
                  color="neutral"
                  variant="ghost"
                  size="xs"
                  aria-label="GitHub"
                />
                <UButton
                  icon="i-lucide-linkedin"
                  color="neutral"
                  variant="ghost"
                  size="xs"
                  aria-label="LinkedIn"
                />
                <UButton
                  icon="i-lucide-mail"
                  color="neutral"
                  variant="ghost"
                  size="xs"
                  aria-label="Mail"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
/* 頁面特定微調 */
</style>
