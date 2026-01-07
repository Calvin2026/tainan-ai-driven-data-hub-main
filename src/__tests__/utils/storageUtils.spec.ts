import { beforeEach, describe, expect, it, vi } from 'vitest'

import { getStorageItem, removeStorageItem, setStorageItem } from '@/utils/storageUtils'

describe('storageUtils', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  describe('setStorageItem', () => {
    it.each([
      { type: '字串', key: 'testKey', value: 'testValue' },
      { type: '數字', key: 'numberKey', value: 42 },
      { type: '物件', key: 'objectKey', value: { name: 'test', value: 123 } },
      { type: '陣列', key: 'arrayKey', value: [1, 2, 3, 4, 5] },
      { type: '布林值 true', key: 'boolTrueKey', value: true },
      { type: '布林值 false', key: 'boolFalseKey', value: false },
      { type: 'null', key: 'nullKey', value: null },
      { type: '空字串', key: 'emptyStringKey', value: '' },
    ])('成功儲存$type資料並返回 true', ({ key, value }) => {
      const result = setStorageItem(key, value)

      expect(result).toBe(true)
      expect(localStorage.getItem(key)).toBe(JSON.stringify(value))
    })

    it('當 localStorage.setItem 拋出錯誤時返回 false 並記錄錯誤', () => {
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new Error('Storage quota exceeded')
      })

      const result = setStorageItem('testKey', 'testValue')

      expect(result).toBe(false)
      expect(consoleErrorSpy).toHaveBeenCalledWith(
        'Failed to set storage item for key: testKey',
        expect.any(Error),
      )
    })
  })

  describe('getStorageItem', () => {
    it.each([
      { type: '字串', key: 'testKey', value: 'testValue', matcher: 'toBe' },
      { type: '數字', key: 'numberKey', value: 42, matcher: 'toBe' },
      { type: '物件', key: 'objectKey', value: { name: 'test', value: 123 }, matcher: 'toEqual' },
      { type: '陣列', key: 'arrayKey', value: [1, 2, 3, 4, 5], matcher: 'toEqual' },
      { type: '布林值 true', key: 'boolTrueKey', value: true, matcher: 'toBe' },
      { type: '布林值 false', key: 'boolFalseKey', value: false, matcher: 'toBe' },
      { type: 'null', key: 'nullKey', value: null, matcher: 'toBe' },
      { type: '空字串', key: 'emptyStringKey', value: '', matcher: 'toBe' },
    ])('成功取得已儲存的$type資料', ({ key, value, matcher }) => {
      localStorage.setItem(key, JSON.stringify(value))

      const result = getStorageItem(key)

      if (matcher === 'toBe') {
        expect(result).toBe(value)
      } else {
        expect(result).toEqual(value)
      }
    })

    it('當 key 不存在時返回 null', () => {
      const result = getStorageItem('nonExistentKey')

      expect(result).toBeNull()
    })

    it('當 JSON 解析失敗時返回 null 並記錄錯誤', () => {
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
      localStorage.setItem('invalidJson', 'invalid json string')

      const result = getStorageItem('invalidJson')

      expect(result).toBeNull()
      expect(consoleErrorSpy).toHaveBeenCalledWith(
        'Failed to get storage item for key: invalidJson',
        expect.any(Error),
      )
    })

    it('當 localStorage.getItem 拋出錯誤時返回 null 並記錄錯誤', () => {
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
      vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
        throw new Error('Storage access denied')
      })

      const result = getStorageItem('testKey')

      expect(result).toBeNull()
      expect(consoleErrorSpy).toHaveBeenCalledWith(
        'Failed to get storage item for key: testKey',
        expect.any(Error),
      )
    })
  })

  describe('removeStorageItem', () => {
    it('成功移除已存在的項目並返回 true', () => {
      localStorage.setItem('testKey', 'testValue')
      expect(localStorage.getItem('testKey')).not.toBeNull()

      const result = removeStorageItem('testKey')

      expect(result).toBe(true)
      expect(localStorage.getItem('testKey')).toBeNull()
    })

    it('當移除不存在的 key 時仍返回 true', () => {
      const result = removeStorageItem('nonExistentKey')

      expect(result).toBe(true)
    })

    it('當 localStorage.removeItem 拋出錯誤時返回 false 並記錄錯誤', () => {
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
      vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
        throw new Error('Storage access denied')
      })

      const result = removeStorageItem('testKey')

      expect(result).toBe(false)
      expect(consoleErrorSpy).toHaveBeenCalledWith(
        'Failed to remove storage item for key: testKey',
        expect.any(Error),
      )
    })
  })

  describe('整合測試', () => {
    it('完整執行 set -> get -> remove 流程', () => {
      const testData = { userId: '12345', userName: 'TestUser', isActive: true }

      const setResult = setStorageItem('userData', testData)
      expect(setResult).toBe(true)

      const getData = getStorageItem<typeof testData>('userData')
      expect(getData).toEqual(testData)

      const removeResult = removeStorageItem('userData')
      expect(removeResult).toBe(true)

      const getAfterRemove = getStorageItem('userData')
      expect(getAfterRemove).toBeNull()
    })

    it('完整處理巢狀物件的 set -> get 流程', () => {
      const nestedData = {
        user: {
          profile: { name: 'test', age: 30 },
          settings: { theme: 'dark', notifications: true },
        },
        metadata: {
          createdAt: '2025-01-01',
          tags: ['tag1', 'tag2'],
        },
      }

      const setResult = setStorageItem('nestedKey', nestedData)
      expect(setResult).toBe(true)

      const result = getStorageItem<typeof nestedData>('nestedKey')
      expect(result).toEqual(nestedData)
      expect(result?.user.profile.name).toBe('test')
      expect(result?.metadata.tags).toEqual(['tag1', 'tag2'])

      const removeResult = removeStorageItem('nestedKey')
      expect(removeResult).toBe(true)

      const getAfterRemove = getStorageItem('nestedKey')
      expect(getAfterRemove).toBeNull()
    })
  })
})
