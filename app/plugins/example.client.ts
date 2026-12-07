/**
 * Client-only Plugin Example
 * 此 plugin 僅在客戶端（瀏覽器）執行
 */

export default defineNuxtPlugin((_nuxtApp) => {
  // 在客戶端執行的初始化邏輯
  console.log('Client plugin 已載入')

  // 提供全域方法
  return {
    provide: {
      // 使用方式: $clientHello()
      clientHello: () => {
        return 'Hello from client plugin!'
      },
      // 使用方式: $formatDate(date)
      formatDate: (date: Date) => {
        return new Intl.DateTimeFormat('zh-TW', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }).format(date)
      }
    }
  }

  // 可以在此處添加客戶端專用的功能，例如:
  // - 瀏覽器事件監聽
  // - localStorage 操作
  // - 第三方客戶端 SDK（如 Google Analytics）
  // - DOM 操作
})
