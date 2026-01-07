import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/vue'
import { afterEach } from 'vitest'

// 在每個測試後自動清理 DOM
afterEach(() => {
  cleanup()
})
