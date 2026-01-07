import { computed } from 'vue'

import { describe, expect, it } from 'vitest'

import { useStyles } from '@/components/AIDatasetButton/composables/useStyles'

describe('useStyles', () => {
  describe('尺寸類別計算', () => {
    it.each([
      { size: 'small', expected: 'w-8 h-8' },
      { size: 'medium', expected: 'px-4 py-2' },
      { size: 'full', expected: 'w-full py-3 px-4' },
    ])('$size: 返回正確的尺寸類別 "$expected"', ({ size, expected }) => {
      const { baseClasses } = useStyles({
        size: computed(() => size as 'small' | 'medium' | 'full'),
        variant: computed(() => 'default'),
        hasText: computed(() => false),
      })

      expect(baseClasses.value).toContainEqual(expected)
    })

    it('未提供 size 時使用 "medium" 預設值', () => {
      const { baseClasses } = useStyles({
        size: computed(() => undefined),
        variant: computed(() => 'default'),
        hasText: computed(() => false),
      })

      expect(baseClasses.value).toContainEqual('px-4 py-2')
    })
  })

  describe('變體類別計算', () => {
    it.each([
      {
        variant: 'default',
        expected:
          'bg-slate-100/80 border-slate-200/60 text-slate-700 hover:bg-slate-300/80 hover:text-slate-800',
      },
      {
        variant: 'success',
        expected: 'bg-green-100/80 border-green-200/60 text-green-700 hover:bg-green-200/80',
      },
      {
        variant: 'danger',
        expected: 'bg-red-100/80 border-red-200/60 text-red-600 hover:bg-red-200/80',
      },
    ])('$variant: 返回正確的變體樣式', ({ variant, expected }) => {
      const { baseClasses } = useStyles({
        size: computed(() => 'medium'),
        variant: computed(() => variant as 'default' | 'success' | 'danger'),
        hasText: computed(() => false),
      })

      expect(baseClasses.value).toContainEqual(expected)
    })

    it('未提供 variant 時使用 "default" 預設值', () => {
      const { baseClasses } = useStyles({
        size: computed(() => 'medium'),
        variant: computed(() => undefined),
        hasText: computed(() => false),
      })

      expect(baseClasses.value).toContainEqual(
        'bg-slate-100/80 border-slate-200/60 text-slate-700 hover:bg-slate-300/80 hover:text-slate-800',
      )
    })
  })

  describe('字級類別計算', () => {
    it.each([
      { size: 'small', expected: 'text-xs' },
      { size: 'medium', expected: 'text-xs md:text-sm' },
      { size: 'full', expected: 'text-sm md:text-base' },
    ])('$size: 返回正確的字級類別 "$expected"', ({ size, expected }) => {
      const { baseClasses } = useStyles({
        size: computed(() => size as 'small' | 'medium' | 'full'),
        variant: computed(() => 'default'),
        hasText: computed(() => false),
      })

      expect(baseClasses.value).toContainEqual(expected)
    })
  })

  describe('圖示樣式計算', () => {
    it('有圖示且有文字時 baseClasses 包含 space-x-2', () => {
      const mockIcon = {}
      const { baseClasses } = useStyles({
        size: computed(() => 'medium'),
        variant: computed(() => 'default'),
        icon: computed(() => mockIcon),
        hasText: computed(() => true),
      })

      const spaceXClass = baseClasses.value.find(
        (cls) => typeof cls === 'object' && 'space-x-2' in cls,
      )
      expect(spaceXClass).toMatchObject({ 'space-x-2': true })
    })

    it('只有圖示無文字時 baseClasses 不包含 space-x-2', () => {
      const mockIcon = {}
      const { baseClasses } = useStyles({
        size: computed(() => 'medium'),
        variant: computed(() => 'default'),
        icon: computed(() => mockIcon),
        hasText: computed(() => false),
      })

      const spaceXClass = baseClasses.value.find(
        (cls) => typeof cls === 'object' && 'space-x-2' in cls,
      )
      expect(spaceXClass).toMatchObject({ 'space-x-2': false })
    })

    it('只有圖示時 iconClasses 包含 mr-0', () => {
      const mockIcon = {}
      const { iconClasses } = useStyles({
        size: computed(() => 'medium'),
        variant: computed(() => 'default'),
        icon: computed(() => mockIcon),
        hasText: computed(() => false),
      })

      const mrClass = iconClasses.value.find((cls) => typeof cls === 'object' && 'mr-0' in cls)
      expect(mrClass).toEqual({ 'mr-0': true })
    })

    it('有圖示和文字時 iconClasses 不包含 mr-0', () => {
      const mockIcon = {}
      const { iconClasses } = useStyles({
        size: computed(() => 'medium'),
        variant: computed(() => 'default'),
        icon: computed(() => mockIcon),
        hasText: computed(() => true),
      })

      const mrClass = iconClasses.value.find((cls) => typeof cls === 'object' && 'mr-0' in cls)
      expect(mrClass).toEqual({ 'mr-0': false })
    })

    it('圖示固定尺寸為 w-4 h-4', () => {
      const mockIcon = {}
      const { iconClasses } = useStyles({
        size: computed(() => 'medium'),
        variant: computed(() => 'default'),
        icon: computed(() => mockIcon),
        hasText: computed(() => false),
      })

      expect(iconClasses.value).toContainEqual('w-4 h-4')
    })
  })

  describe('禁用狀態樣式', () => {
    it('disabled=true 時 baseClasses 包含禁用樣式類別', () => {
      const { baseClasses } = useStyles({
        size: computed(() => 'medium'),
        variant: computed(() => 'default'),
        hasText: computed(() => false),
        disabled: computed(() => true),
      })

      const disabledClass = baseClasses.value.find(
        (cls) =>
          typeof cls === 'object' &&
          'opacity-40 grayscale cursor-not-allowed hover:scale-100 hover:shadow-lg' in cls,
      )
      expect(disabledClass).toMatchObject({
        'opacity-40 grayscale cursor-not-allowed hover:scale-100 hover:shadow-lg': true,
      })
    })

    it('disabled=false 時 baseClasses 不包含禁用樣式類別', () => {
      const { baseClasses } = useStyles({
        size: computed(() => 'medium'),
        variant: computed(() => 'default'),
        hasText: computed(() => false),
        disabled: computed(() => false),
      })

      const disabledClass = baseClasses.value.find(
        (cls) =>
          typeof cls === 'object' &&
          'opacity-40 grayscale cursor-not-allowed hover:scale-100 hover:shadow-lg' in cls,
      )
      expect(disabledClass).toMatchObject({
        'opacity-40 grayscale cursor-not-allowed hover:scale-100 hover:shadow-lg': false,
      })
    })

    it('未提供 disabled 時不包含禁用樣式', () => {
      const { baseClasses } = useStyles({
        size: computed(() => 'medium'),
        variant: computed(() => 'default'),
        hasText: computed(() => false),
      })

      const disabledClass = baseClasses.value.find(
        (cls) =>
          typeof cls === 'object' &&
          'opacity-40 grayscale cursor-not-allowed hover:scale-100 hover:shadow-lg' in cls,
      )
      expect(disabledClass).toMatchObject({
        'opacity-40 grayscale cursor-not-allowed hover:scale-100 hover:shadow-lg': false,
      })
    })
  })

  describe('響應式更新', () => {
    it('size 變更時樣式正確更新', () => {
      const sizeRef = computed(() => 'small' as 'small' | 'medium' | 'full')
      const { baseClasses } = useStyles({
        size: sizeRef,
        variant: computed(() => 'default'),
        hasText: computed(() => false),
      })

      expect(baseClasses.value).toContainEqual('w-8 h-8')
      expect(baseClasses.value).toContainEqual('text-xs')
    })

    it('variant 變更時樣式正確更新', () => {
      const variantRef = computed(() => 'success' as 'default' | 'success' | 'danger')
      const { baseClasses } = useStyles({
        size: computed(() => 'medium'),
        variant: variantRef,
        hasText: computed(() => false),
      })

      expect(baseClasses.value).toContainEqual(
        'bg-green-100/80 border-green-200/60 text-green-700 hover:bg-green-200/80',
      )
    })

    it('disabled 變更時樣式正確更新', () => {
      const disabledRef = computed(() => true)
      const { baseClasses } = useStyles({
        size: computed(() => 'medium'),
        variant: computed(() => 'default'),
        hasText: computed(() => false),
        disabled: disabledRef,
      })

      const disabledClass = baseClasses.value.find(
        (cls) =>
          typeof cls === 'object' &&
          'opacity-40 grayscale cursor-not-allowed hover:scale-100 hover:shadow-lg' in cls,
      )
      expect(disabledClass).toMatchObject({
        'opacity-40 grayscale cursor-not-allowed hover:scale-100 hover:shadow-lg': true,
      })
    })
  })

  describe('基礎樣式類別', () => {
    it('始終包含基礎 Glassmorphism 樣式', () => {
      const { baseClasses } = useStyles({
        size: computed(() => 'medium'),
        variant: computed(() => 'default'),
        hasText: computed(() => false),
      })

      const expectedBaseClasses = [
        'backdrop-blur-sm border rounded-2xl shadow-lg shadow-black/10 font-medium',
        'focus:outline-none transition-all duration-200 cursor-pointer',
        'hover:shadow-xl hover:scale-[1.02]',
        'flex items-center justify-center',
      ]

      expectedBaseClasses.forEach((cls) => {
        expect(baseClasses.value).toContainEqual(cls)
      })
    })
  })
})
