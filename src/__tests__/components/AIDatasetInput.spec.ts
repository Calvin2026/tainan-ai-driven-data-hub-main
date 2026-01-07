import { h } from 'vue'

import userEvent from '@testing-library/user-event'
import { render, screen } from '@testing-library/vue'
import { beforeEach, describe, expect, it } from 'vitest'

import AIDatasetInput from '@/components/AIDatasetInput/index.vue'

describe('AIDatasetInput', () => {
  describe('Props 渲染測試', () => {
    it('應該正確渲染 label', () => {
      render(AIDatasetInput, {
        props: {
          id: 'test',
          label: '使用者名稱',
        },
      })

      expect(screen.getByText('使用者名稱')).toBeInTheDocument()
    })

    it('應該正確渲染 placeholder', () => {
      render(AIDatasetInput, {
        props: {
          placeholder: '請輸入文字',
        },
      })

      expect(screen.getByPlaceholderText('請輸入文字')).toBeInTheDocument()
    })

    it('應該正確綁定 type 屬性', () => {
      render(AIDatasetInput, {
        props: {
          id: 'password',
          label: '密碼',
          type: 'password',
        },
      })

      // 無法使用 getByRole，因為 ARIA role 不是 textbox，且沒有對應的標準 role
      const input = screen.getByLabelText('密碼') as HTMLInputElement
      expect(input).toHaveAttribute('type', 'password')
    })

    it('應該正確顯示 modelValue', () => {
      render(AIDatasetInput, {
        props: {
          modelValue: '初始值',
        },
      })

      expect(screen.getByDisplayValue('初始值')).toBeInTheDocument()
    })

    it('應該在 disabled 為 true 時禁用輸入框', () => {
      render(AIDatasetInput, {
        props: {
          disabled: true,
        },
      })

      const input = screen.getByRole('textbox')
      expect(input).toBeDisabled()
    })

    it('應該在 required 為 true 時顯示必填標記', () => {
      render(AIDatasetInput, {
        props: {
          label: '電子郵件',
          required: true,
        },
      })

      expect(screen.getByText('*')).toBeInTheDocument()
    })

    it('應該正確設置 autocomplete 屬性', () => {
      render(AIDatasetInput, {
        props: {
          id: 'email',
          label: '電子郵件',
          autocomplete: 'email',
        },
      })

      const input = screen.getByLabelText('電子郵件') as HTMLInputElement
      expect(input).toHaveAttribute('autocomplete', 'email')
    })
  })

  describe('v-model 雙向綁定', () => {
    it('應該在輸入時發送 update:modelValue 事件', async () => {
      const user = userEvent.setup()

      const { emitted } = render(AIDatasetInput, {
        props: {
          modelValue: '',
        },
      })

      const input = screen.getByRole('textbox') as HTMLInputElement

      await user.type(input, 'new text')

      expect(emitted('update:modelValue')).toBeDefined()
    })

    it('應該在外部改變 modelValue 時更新輸入框', async () => {
      const { rerender } = render(AIDatasetInput, {
        props: {
          modelValue: 'initial',
        },
      })

      const input = screen.getByRole('textbox') as HTMLInputElement
      expect(input.value).toBe('initial')

      await rerender({
        modelValue: 'updated',
      })

      expect(input.value).toBe('updated')
    })
  })

  describe('事件發送測試', () => {
    let user: ReturnType<typeof userEvent.setup>

    beforeEach(() => {
      user = userEvent.setup()
    })

    it('應該在輸入時發送 input 事件', async () => {
      const { emitted } = render(AIDatasetInput)

      const input = screen.getByRole('textbox') as HTMLInputElement
      const typeText = 'test'
      await user.type(input, typeText)

      expect(emitted('input')).toBeDefined()
      expect(emitted('input')?.length).toBe(typeText.length)
    })

    it('應該在獲得焦點時發送 focus 事件', async () => {
      const { emitted } = render(AIDatasetInput)

      const input = screen.getByRole('textbox') as HTMLInputElement

      await user.click(input)

      expect(emitted('focus')).toBeDefined()
      expect(emitted('focus')?.length).toBe(1)
    })

    it('應該在失去焦點時發送 blur 事件', async () => {
      const { emitted } = render(AIDatasetInput)

      const input = screen.getByRole('textbox') as HTMLInputElement

      await user.click(input)
      await user.tab()

      expect(emitted('blur')).toBeDefined()
      expect(emitted('blur')?.length).toBe(1)
    })

    it('應該同時發送 input 和 update:modelValue 事件', async () => {
      const { emitted } = render(AIDatasetInput, {
        props: {
          modelValue: '',
        },
      })

      const input = screen.getByRole('textbox') as HTMLInputElement

      await user.type(input, 'a')

      expect(emitted('input')).toBeDefined()
      expect(emitted('update:modelValue')).toBeDefined()
      expect(emitted('input')?.length).toBe(emitted('update:modelValue')?.length)
    })

    it('input 事件和 update:modelValue 事件應該傳遞正確的輸入值', async () => {
      const { emitted } = render(AIDatasetInput)

      const input = screen.getByRole('textbox') as HTMLInputElement

      const typeText = 'test'
      await user.type(input, typeText)

      const inputEvents = emitted('input') as string[][]
      expect(inputEvents[inputEvents.length - 1][0]).toBe(typeText)
      const updateModelValueEvents = emitted('update:modelValue') as string[][]
      expect(updateModelValueEvents[updateModelValueEvents.length - 1][0]).toBe(typeText)
    })
  })

  describe('錯誤狀態管理', () => {
    it('應該在有 error prop 時顯示錯誤訊息', () => {
      render(AIDatasetInput, {
        props: {
          error: '此欄位為必填',
        },
      })

      expect(screen.getByText('此欄位為必填')).toBeInTheDocument()
    })

    it('應該在無 error prop 時不顯示錯誤訊息', () => {
      render(AIDatasetInput)

      const errorMessage = screen.queryByText('此欄位為必填')
      expect(errorMessage).toBeNull()
    })

    it('應該在 error 從有到無時移除錯誤訊息', async () => {
      const { rerender } = render(AIDatasetInput, {
        props: {
          error: '錯誤訊息',
        },
      })

      expect(screen.getByText('錯誤訊息')).toBeInTheDocument()

      await rerender({
        error: undefined,
      })

      expect(screen.queryByText('錯誤訊息')).toBeNull()
    })
  })

  describe('右側圖示功能', () => {
    it('應該在提供 rightIcon 時顯示圖示按鈕', () => {
      const TestIcon = h('svg')

      render(AIDatasetInput, {
        props: {
          rightIcon: TestIcon,
        },
      })

      expect(screen.getByRole('button')).toBeInTheDocument()
    })

    it('應該在點擊右側圖示時發送 rightIconClick 事件', async () => {
      const user = userEvent.setup()

      const TestIcon = h('svg', { 'data-testid': 'test-icon' })

      const { emitted } = render(AIDatasetInput, {
        props: {
          rightIcon: TestIcon,
        },
      })

      const iconButton = screen.getByRole('button')

      await user.click(iconButton)

      expect(emitted('rightIconClick')).toBeDefined()
      expect(emitted('rightIconClick')?.length).toBe(1)
    })

    it('應該在無 rightIcon 時不顯示圖示按鈕', () => {
      render(AIDatasetInput)

      const iconButton = screen.queryByRole('button')
      expect(iconButton).toBeNull()
    })
  })

  describe('Disabled 狀態邏輯', () => {
    it('應該在 disabled 為 true 時無法編輯', async () => {
      const user = userEvent.setup()

      render(AIDatasetInput, {
        props: {
          disabled: true,
          modelValue: 'initial',
        },
      })

      const input = screen.getByRole('textbox') as HTMLInputElement

      // 嘗試輸入 (user-event 會尊重 disabled 屬性)
      await user.type(input, 'new value')

      expect(input.disabled).toBe(true)
      expect(input.value).toBe('initial')
    })

    it('應該在 disabled 狀態下仍能正確顯示 modelValue', () => {
      render(AIDatasetInput, {
        props: {
          disabled: true,
          modelValue: 'disabled value',
        },
      })

      const input = screen.getByDisplayValue('disabled value') as HTMLInputElement
      expect(input.value).toBe('disabled value')
      expect(input.disabled).toBe(true)
    })
  })

  describe('邊界情況測試', () => {
    let user: ReturnType<typeof userEvent.setup>

    beforeEach(() => {
      user = userEvent.setup()
    })

    it('應該正確處理空字串輸入', async () => {
      const { emitted } = render(AIDatasetInput, {
        props: {
          modelValue: 'test',
        },
      })

      const input = screen.getByRole('textbox') as HTMLInputElement

      await user.clear(input)

      expect(emitted('update:modelValue')).toBeDefined()
      const updateEvents = emitted('update:modelValue') as string[][]
      expect(updateEvents[updateEvents.length - 1][0]).toBe('')
    })

    it('應該正確處理特殊字元輸入', async () => {
      const { emitted } = render(AIDatasetInput)

      const input = screen.getByRole('textbox') as HTMLInputElement

      const specialChars = '!@#$%^&*()'
      await user.type(input, specialChars)

      expect(emitted('update:modelValue')).toBeDefined()
      const updateEvents = emitted('update:modelValue') as string[][]
      expect(updateEvents[updateEvents.length - 1][0]).toBe(specialChars)
    })

    it('應該正確處理長文字輸入', async () => {
      const { emitted } = render(AIDatasetInput)

      const input = screen.getByRole('textbox') as HTMLInputElement

      const longText = 'a'.repeat(100)
      await user.type(input, longText)

      expect(emitted('update:modelValue')).toBeDefined()
      const updateEvents = emitted('update:modelValue') as string[][]
      expect(updateEvents[updateEvents.length - 1][0]).toBe(longText)
    })
  })
})
