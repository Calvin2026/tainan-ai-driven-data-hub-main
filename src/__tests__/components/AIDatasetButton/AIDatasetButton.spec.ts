import { h, markRaw } from 'vue'

import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'

import AIDatasetButton from '@/components/AIDatasetButton/index.vue'

// Mock 圖示元件 - 使用 markRaw 避免 Vue 將其轉為響應式物件
const MockIcon = markRaw({
  name: 'MockIcon',
  render() {
    return h('svg', { class: 'mock-icon' })
  },
})

describe('AIDatasetButton', () => {
  describe('Props 預設值測試', () => {
    it('所有 props 使用正確的預設值', () => {
      const wrapper = mount(AIDatasetButton)

      // 驗證 HTML 屬性預設值
      expect(wrapper.attributes('type')).toBe('button')
      expect(wrapper.attributes('disabled')).toBeUndefined()

      // 驗證樣式有被套用（由 size='medium' 和 variant='default' 產生）
      expect(wrapper.element.className).toBeTruthy()
      expect(wrapper.element.className.length).toBeGreaterThan(0)

      // 驗證沒有額外的 DOM 元素（無 icon、無 text）
      expect(wrapper.findComponent(MockIcon).exists()).toBe(false)
      expect(wrapper.find('span').exists()).toBe(false)
    })
  })

  describe('Props 與 useStyles 整合測試', () => {
    it.each([
      { size: 'small', isDefault: false },
      { size: 'medium', isDefault: true },
      { size: 'full', isDefault: false },
    ] as const)('size="$size" 正確傳遞並產生對應樣式', ({ size, isDefault }) => {
      const wrapper = mount(AIDatasetButton, {
        props: { size },
      })
      const defaultWrapper = mount(AIDatasetButton)

      // 驗證 className 存在
      expect(wrapper.element.className).toBeTruthy()

      // 驗證不同 size 產生不同/相同的樣式
      if (isDefault) {
        expect(wrapper.element.className).toBe(defaultWrapper.element.className)
      } else {
        expect(wrapper.element.className).not.toBe(defaultWrapper.element.className)
      }
    })

    it.each([
      { variant: 'default', isDefault: true },
      { variant: 'success', isDefault: false },
      { variant: 'danger', isDefault: false },
    ] as const)('variant="$variant" 正確傳遞並產生對應樣式', ({ variant, isDefault }) => {
      const wrapper = mount(AIDatasetButton, {
        props: { variant },
      })
      const defaultWrapper = mount(AIDatasetButton)

      // 驗證 className 存在
      expect(wrapper.element.className).toBeTruthy()

      // 驗證不同 variant 產生不同/相同的樣式
      if (isDefault) {
        expect(wrapper.element.className).toBe(defaultWrapper.element.className)
      } else {
        expect(wrapper.element.className).not.toBe(defaultWrapper.element.className)
      }
    })

    it('iconClasses 正確套用到圖示元件', () => {
      const wrapper = mount(AIDatasetButton, {
        props: { icon: MockIcon },
      })
      const iconComponent = wrapper.findComponent(MockIcon)
      expect(iconComponent.element.className).toBeTruthy()
    })
  })

  describe('Props 測試 - type', () => {
    it.each([{ type: 'button' }, { type: 'submit' }] as const)(
      '正確設定 type="$type"',
      ({ type }) => {
        const wrapper = mount(AIDatasetButton, {
          props: { type },
        })
        expect(wrapper.attributes('type')).toBe(type)
      },
    )
  })

  describe('Props 測試 - text', () => {
    it('未提供時不顯示 span 元素', () => {
      const wrapper = mount(AIDatasetButton)
      expect(wrapper.find('span').exists()).toBe(false)
    })

    it('提供時正確顯示文字內容且無圖示', () => {
      const wrapper = mount(AIDatasetButton, {
        props: { text: '確認送出' },
      })
      // 驗證文字正確顯示
      expect(wrapper.find('span').exists()).toBe(true)
      expect(wrapper.find('span').text()).toBe('確認送出')

      // 驗證沒有圖示（因為只提供 text，沒提供 icon）
      expect(wrapper.findComponent(MockIcon).exists()).toBe(false)
    })

    it('支援英文文字', () => {
      const wrapper = mount(AIDatasetButton, {
        props: { text: 'Submit' },
      })
      expect(wrapper.find('span').text()).toBe('Submit')
    })

    it('空字串時不顯示 span 元素', () => {
      const wrapper = mount(AIDatasetButton, {
        props: { text: '' },
      })
      expect(wrapper.find('span').exists()).toBe(false)
    })

    it('支援長文字內容', () => {
      const longText = '這是一段非常長的按鈕文字內容用於測試按鈕是否能正確處理長文字'
      const wrapper = mount(AIDatasetButton, {
        props: { text: longText },
      })
      expect(wrapper.find('span').text()).toBe(longText)
    })

    it('特殊字元會被正確轉義', () => {
      const specialText = '<script>alert("test")</script>'
      const wrapper = mount(AIDatasetButton, {
        props: { text: specialText },
      })
      expect(wrapper.find('span').text()).toBe(specialText)
    })

    it('null 值時不顯示 span 元素', () => {
      const wrapper = mount(AIDatasetButton, {
        props: { text: null as unknown as string },
      })
      expect(wrapper.find('span').exists()).toBe(false)
    })

    it('undefined 值時不顯示 span 元素', () => {
      const wrapper = mount(AIDatasetButton, {
        props: { text: undefined },
      })
      expect(wrapper.find('span').exists()).toBe(false)
    })
  })

  describe('Props 測試 - disabled', () => {
    it.each([
      { disabled: true, expected: 'toBeDefined' },
      { disabled: false, expected: 'toBeUndefined' },
    ] as const)('disabled=$disabled 時按鈕狀態正確', ({ disabled, expected }) => {
      const wrapper = mount(AIDatasetButton, {
        props: { disabled },
      })

      if (expected === 'toBeDefined') {
        expect(wrapper.attributes('disabled')).toBeDefined()
      } else {
        expect(wrapper.attributes('disabled')).toBeUndefined()
      }
    })
  })

  describe('Props 測試 - icon', () => {
    it('未提供時不顯示圖示', () => {
      const wrapper = mount(AIDatasetButton)
      expect(wrapper.findComponent(MockIcon).exists()).toBe(false)
    })

    it('提供時正確渲染圖示元件且無文字', () => {
      const wrapper = mount(AIDatasetButton, {
        props: { icon: MockIcon },
      })
      // 驗證圖示正確渲染
      const iconComponent = wrapper.findComponent(MockIcon)
      expect(iconComponent.exists()).toBe(true)
      // 驗證 AIDatasetButton 傳遞的 iconClasses (w-4 h-4)
      expect(iconComponent.classes()).toContain('w-4')
      expect(iconComponent.classes()).toContain('h-4')

      // 驗證沒有文字（因為只提供 icon，沒提供 text）
      expect(wrapper.find('span').exists()).toBe(false)
    })

    it('圖示元件套用 iconClasses', () => {
      const wrapper = mount(AIDatasetButton, {
        props: { icon: MockIcon },
      })
      const iconComponent = wrapper.findComponent(MockIcon)
      // 驗證有 class 被套用（具體 class 由 useStyles 測試）
      expect(iconComponent.element.className).toBeTruthy()
    })

    it('null 值時不顯示圖示', () => {
      const wrapper = mount(AIDatasetButton, {
        props: { icon: null as unknown as undefined },
      })
      expect(wrapper.findComponent(MockIcon).exists()).toBe(false)
    })

    it('undefined 值時不顯示圖示', () => {
      const wrapper = mount(AIDatasetButton, {
        props: { icon: undefined },
      })
      expect(wrapper.findComponent(MockIcon).exists()).toBe(false)
    })
  })

  describe('事件測試 - click', () => {
    it('點擊按鈕時正確觸發 click 事件', async () => {
      const wrapper = mount(AIDatasetButton)
      await wrapper.trigger('click')
      expect(wrapper.emitted()).toHaveProperty('click')
    })

    it('click 事件傳遞正確的 MouseEvent', async () => {
      const wrapper = mount(AIDatasetButton)
      await wrapper.trigger('click')
      const clickEvents = wrapper.emitted('click')
      expect(clickEvents).toHaveLength(1)
      expect(clickEvents![0][0]).toBeInstanceOf(MouseEvent)
    })

    it('disabled 狀態下不觸發 click 事件處理器', async () => {
      const handleClick = vi.fn()
      const wrapper = mount(AIDatasetButton, {
        props: { disabled: true },
        attrs: { onClick: handleClick },
      })

      await wrapper.trigger('click')
      expect(handleClick).not.toHaveBeenCalled()
    })
  })

  describe('複雜場景整合測試', () => {
    it('完整配置場景：同時設定所有 props (圖示、文字、樣式變體、尺寸、類型)', () => {
      const wrapper = mount(AIDatasetButton, {
        props: {
          size: 'full',
          variant: 'success',
          type: 'submit',
          icon: MockIcon,
          text: '完整按鈕',
          disabled: false,
        },
      })

      expect(wrapper.attributes('type')).toBe('submit')
      expect(wrapper.findComponent(MockIcon).exists()).toBe(true)
      expect(wrapper.find('span').text()).toBe('完整按鈕')
      expect(wrapper.attributes('disabled')).toBeUndefined()
    })
  })
})
