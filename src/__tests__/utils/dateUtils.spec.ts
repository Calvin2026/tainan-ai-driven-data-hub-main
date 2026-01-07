import { describe, expect, it } from 'vitest'

import { formatCreatedAt } from '@/utils/dateUtils'

describe('dateUtils', () => {
  describe('formatCreatedAt', () => {
    describe('基本功能測試', () => {
      it('應該正確格式化 Date 物件為包含日期和時間的字串', () => {
        const date = new Date('2024-01-15T10:30:00+08:00')
        const result = formatCreatedAt(date)

        expect(result).toBe('2024/01/15 上午10:30')
      })

      it('應該正確格式化 ISO 字串為包含日期和時間的字串', () => {
        const dateString = '2024-01-15T10:30:00+08:00'
        const result = formatCreatedAt(dateString)

        expect(result).toBe('2024/01/15 上午10:30')
      })
    })

    describe('時間格式測試', () => {
      it('應該正確顯示上午時段', () => {
        const date = new Date('2024-01-15T09:30:00+08:00')
        const result = formatCreatedAt(date)

        expect(result).toBe('2024/01/15 上午09:30')
      })

      it('應該正確顯示下午時段', () => {
        const date = new Date('2024-01-15T14:30:00+08:00')
        const result = formatCreatedAt(date)

        expect(result).toBe('2024/01/15 下午02:30')
      })

      it('應該正確處理午夜時間 (00:00)', () => {
        const date = new Date('2024-01-15T00:00:00+08:00')
        const result = formatCreatedAt(date)

        expect(result).toBe('2024/01/15 上午12:00')
      })

      it('應該正確處理正午時間 (12:00)', () => {
        const date = new Date('2024-01-15T12:00:00+08:00')
        const result = formatCreatedAt(date)

        expect(result).toBe('2024/01/15 下午12:00')
      })

      it('應該正確處理深夜時間 (23:59)', () => {
        const date = new Date('2024-01-15T23:59:00+08:00')
        const result = formatCreatedAt(date)

        expect(result).toBe('2024/01/15 下午11:59')
      })
    })

    describe('邊界日期測試', () => {
      it('應該正確處理年初日期 (1月1日)', () => {
        const date = new Date('2024-01-01T10:30:00+08:00')
        const result = formatCreatedAt(date)

        expect(result).toBe('2024/01/01 上午10:30')
      })

      it('應該正確處理年末日期 (12月31日)', () => {
        const date = new Date('2024-12-31T10:30:00+08:00')
        const result = formatCreatedAt(date)

        expect(result).toBe('2024/12/31 上午10:30')
      })

      it('應該正確處理閏年日期 (2月29日)', () => {
        const date = new Date('2024-02-29T10:30:00+08:00')
        const result = formatCreatedAt(date)

        expect(result).toBe('2024/02/29 上午10:30')
      })

      it('應該正確處理世紀交替日期 (2000/1/1)', () => {
        const date = new Date('2000-01-01T10:30:00+08:00')
        const result = formatCreatedAt(date)

        expect(result).toBe('2000/01/01 上午10:30')
      })
    })

    describe('錯誤處理測試', () => {
      it('應該處理無效的日期字串', () => {
        const result = formatCreatedAt('invalid-date')

        expect(result).toBe('-')
      })

      it('應該處理空字串', () => {
        const result = formatCreatedAt('')

        expect(result).toBe('-')
      })

      it('應該處理 Invalid Date 物件', () => {
        const invalidDate = new Date('xyz')
        const result = formatCreatedAt(invalidDate)

        expect(result).toBe('-')
      })

      it('應該處理非常見格式的無效日期', () => {
        const result = formatCreatedAt('not a date at all')

        expect(result).toBe('-')
      })
    })
  })
})
