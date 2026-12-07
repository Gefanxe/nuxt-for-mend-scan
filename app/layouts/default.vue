<template>
  <div>
    <UHeader>
      <template #left>
        <NuxtLink to="/">
          <AppLogo class="w-auto h-6 shrink-0" />
        </NuxtLink>

        <TemplateMenu />

        <!-- 頂部導覽連結 -->
        <nav class="hidden md:flex items-center gap-6 ml-6 border-l border-gray-200 dark:border-gray-800 pl-6">
          <NuxtLink
            to="/"
            class="text-sm font-medium transition-colors hover:text-gray-900 dark:hover:text-white"
            exact-active-class="text-primary-600 dark:text-primary-400 font-semibold"
            inactive-class="text-gray-500 dark:text-gray-400"
          >
            首頁
          </NuxtLink>
          <NuxtLink
            to="/about"
            class="text-sm font-medium transition-colors hover:text-gray-900 dark:hover:text-white"
            active-class="text-primary-600 dark:text-primary-400 font-semibold"
            inactive-class="text-gray-500 dark:text-gray-400"
          >
            關於我們
          </NuxtLink>
          <NuxtLink
            to="/information"
            class="text-sm font-medium transition-colors hover:text-gray-900 dark:hover:text-white"
            active-class="text-primary-600 dark:text-primary-400 font-semibold"
            inactive-class="text-gray-500 dark:text-gray-400"
          >
            資訊中心
          </NuxtLink>
        </nav>
      </template>

      <template #right>
        <!-- 行動版快速導覽（在小螢幕時顯示以利導覽） -->
        <div class="flex md:hidden items-center gap-2 mr-2">
          <UButton
            to="/about"
            label="關於"
            size="xs"
            variant="ghost"
            color="neutral"
          />
          <UButton
            to="/information"
            label="資訊"
            size="xs"
            variant="ghost"
            color="neutral"
          />
        </div>

        <UColorModeButton />

        <UButton
          to="https://github.com/nuxt-ui-templates/starter"
          target="_blank"
          icon="i-simple-icons-github"
          aria-label="GitHub"
          color="neutral"
          variant="ghost"
        />
      </template>
    </UHeader>

    <UMain>
      <slot />
    </UMain>

    <USeparator icon="i-simple-icons-nuxtdotjs" />

    <UFooter>
      <template #left>
        <div class="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
          <p class="text-sm text-muted">
            Built with Nuxt UI • © {{ new Date().getFullYear() }}
          </p>
          <div class="flex items-center gap-4">
            <NuxtLink
              to="/about"
              class="text-xs text-gray-500 hover:text-primary transition-colors"
            >
              關於我們
            </NuxtLink>
            <NuxtLink
              to="/information"
              class="text-xs text-gray-500 hover:text-primary transition-colors"
            >
              資訊中心
            </NuxtLink>
          </div>
        </div>
      </template>

      <template #right>
        <UButton
          to="https://github.com/nuxt-ui-templates/starter"
          target="_blank"
          icon="i-simple-icons-github"
          aria-label="GitHub"
          color="neutral"
          variant="ghost"
        />
      </template>
    </UFooter>
  </div>
</template>

<style scoped>
/* 這裡可以視需求加入針對導覽列的微動畫 */
a {
  position: relative;
}
a::after {
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  bottom: -4px;
  left: 0;
  background-color: var(--color-primary-500, #3b82f6);
  transition: width 0.2s ease-in-out;
}
a:hover::after {
  width: 100%;
}
a.text-primary-600::after, a.text-primary-400::after {
  width: 100%;
}
</style>
