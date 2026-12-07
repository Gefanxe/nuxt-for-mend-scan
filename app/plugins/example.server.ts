/**
 * Server-only Plugin Example
 * 此 plugin 僅在伺服器端執行
 */

export default defineNuxtPlugin((_nuxtApp) => {
  // 在伺服器端執行的初始化邏輯
  console.log('Server plugin 已載入')

  // 提供全域方法
  return {
    provide: {
      // 使用方式: $serverHello()
      serverHello: () => {
        return 'Hello from server plugin!'
      },
      // 使用方式: $getServerTime()
      getServerTime: () => {
        return new Date().toISOString()
      },
      // 使用方式: $serverInfo()
      serverInfo: () => {
        return {
          platform: process.platform,
          nodeVersion: process.version,
          env: process.env.NODE_ENV
        }
      }
    }
  }

  // 可以在此處添加伺服器端專用的功能，例如:
  // - 資料庫連接初始化
  // - 伺服器端 API 客戶端設定
  // - 日誌記錄系統
  // - 快取系統初始化
})
