<script setup lang="ts">
/**
 * @description AIDatasetSelect 自定義下拉選擇組件
 *
 * 功能包含：
 * - 符合 Glassmorphism 設計風格的下拉選單
 * - 完整的鍵盤導航支援 (上下箭頭、Enter、Escape)
 * - 點擊外部關閉功能
 * - 可選的清除按鈕
 * - 支援禁用狀態和錯誤狀態
 * - 響應式設計適配
 * - 無障礙設計支援
 *
 * @props modelValue - 當前選中的值，支援 string | number | null
 * @props options - 下拉選項陣列，必填
 *   - value: 選項值
 *   - label: 顯示標籤
 *   - disabled: 是否禁用
 * @props label - 標籤文字，選填
 * @props placeholder - 預留位置文字，預設 '請選擇...'
 * @props disabled - 是否禁用，預設 false
 * @props size - 尺寸大小，預設 'full'
 * @props clearable - 是否顯示清除按鈕，預設 false
 * @props error - 錯誤狀態，預設 false
 * @props errorMessage - 錯誤訊息，選填
 *
 * @props required - 是否為必填欄位，為 true 時在 label 後顯示紅色 *
 *
 * @emits update:modelValue - 值改變事件，參數為新的選中值
 * @emits change - 選項改變事件，參數為新值和選項物件
 * @emits open - 下拉框展開事件
 * @emits close - 下拉框關閉事件
 * @emits clear - 清除事件
 */
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'

import { ChevronDownIcon, XMarkIcon } from '@heroicons/vue/24/outline'

import { useSelectStyles } from '@/components/AIDatasetSelect/composables/useStyles'
import type {
  AIDatasetSelectEmitTypes,
  AIDatasetSelectPropTypes,
  SelectOptionType,
} from '@/components/AIDatasetSelect/types'

defineOptions({
  name: 'AIDatasetSelect',
})

const props = withDefaults(defineProps<AIDatasetSelectPropTypes>(), {
  label: '',
  placeholder: '請選擇...',
  disabled: false,
  size: 'full',
  clearable: false,
  error: false,
  errorMessage: '',
})

const emit = defineEmits<AIDatasetSelectEmitTypes>()

const {
  containerClasses,
  labelClasses,
  clearButtonClasses,
  dropdownClasses,
  placeholderClasses,
  selectedTextClasses,
  errorMessageClasses,
  sizeClasses,
  getTriggerClasses,
  getArrowClasses,
  getOptionClasses,
} = useSelectStyles()

const isOpen = ref(false)
const dropdownRef = ref<HTMLElement>()
const triggerRef = ref<HTMLElement>()
const highlightedIndex = ref(-1)

/**
 * 當前選中的選項
 */
const selectedOption = computed(() => {
  return props.options.find((option) => option.value === props.modelValue) || null
})

/**
 * 顯示的文字
 */
const displayText = computed(() => {
  return selectedOption.value?.label || props.placeholder
})

/**
 * 是否顯示預留位置文字
 */
const isPlaceholder = computed(() => {
  return !selectedOption.value
})

/**
 * 可用的選項 (排除禁用的)
 */
const availableOptions = computed(() => {
  return props.options.filter((option) => !option.disabled)
})

/**
 * 是否可以清除
 */
const canClear = computed(() => {
  return props.clearable && selectedOption.value && !props.disabled
})

/**
 * 打開下拉選單
 */
const openDropdown = () => {
  if (props.disabled) return

  isOpen.value = true
  highlightedIndex.value = -1

  // 如果有選中項，高亮顯示
  if (selectedOption.value) {
    const index = availableOptions.value.findIndex(
      (option) => option.value === selectedOption.value!.value,
    )
    if (index !== -1) {
      highlightedIndex.value = index
    }
  }

  emit('open')
}

/**
 * 關閉下拉選單
 */
const closeDropdown = () => {
  isOpen.value = false
  highlightedIndex.value = -1
  emit('close')
}

/**
 * 切換下拉選單狀態
 */
const toggleDropdown = () => {
  if (isOpen.value) {
    closeDropdown()
  } else {
    openDropdown()
  }
}

/**
 * 選擇選項
 */
const selectOption = (option: SelectOptionType) => {
  if (option.disabled || props.disabled) return

  const newValue = option.value
  emit('update:modelValue', newValue)
  emit('change', newValue, option)
  closeDropdown()
}

/**
 * 清除選中值
 */
const clearSelection = () => {
  if (!canClear.value) return

  emit('update:modelValue', null)
  emit('change', null, null)
  emit('clear')
}

/**
 * 處理鍵盤事件
 */
const handleKeydown = (event: KeyboardEvent) => {
  if (props.disabled) return

  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault()
      if (!isOpen.value) {
        openDropdown()
      } else {
        highlightedIndex.value = Math.min(
          highlightedIndex.value + 1,
          availableOptions.value.length - 1,
        )
      }
      break

    case 'ArrowUp':
      event.preventDefault()
      if (isOpen.value) {
        highlightedIndex.value = Math.max(highlightedIndex.value - 1, 0)
      }
      break

    case 'Enter':
      event.preventDefault()
      if (!isOpen.value) {
        openDropdown()
      } else if (highlightedIndex.value >= 0) {
        selectOption(availableOptions.value[highlightedIndex.value])
      }
      break

    case 'Escape':
      event.preventDefault()
      closeDropdown()
      break

    case 'Tab':
      closeDropdown()
      break
  }
}

/**
 * 處理點擊外部關閉
 */
const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as Node

  if (
    dropdownRef.value &&
    !dropdownRef.value.contains(target) &&
    triggerRef.value &&
    !triggerRef.value.contains(target)
  ) {
    closeDropdown()
  }
}

// 生命週期鉤子
onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

// 監聽選項變化，重置高亮
watch(
  () => props.options,
  () => {
    highlightedIndex.value = -1
  },
)
</script>

<template>
  <div :class="[containerClasses, sizeClasses[size]]">
    <!-- 標籤 -->
    <label v-if="label" :class="labelClasses">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>

    <!-- 選擇器觸發器 -->
    <div ref="dropdownRef" class="relative">
      <button
        ref="triggerRef"
        type="button"
        :class="getTriggerClasses(disabled, error)"
        :disabled="disabled"
        :aria-expanded="isOpen"
        :aria-haspopup="true"
        @click="toggleDropdown"
        @keydown="handleKeydown"
      >
        <!-- 顯示文字 -->
        <span :class="[selectedTextClasses, isPlaceholder ? placeholderClasses : '']">
          {{ displayText }}
        </span>

        <!-- 清除按鈕 -->
        <button
          v-if="canClear"
          type="button"
          :class="clearButtonClasses"
          @click.stop="clearSelection"
        >
          <XMarkIcon />
        </button>

        <!-- 下拉箭頭 -->
        <ChevronDownIcon :class="getArrowClasses(isOpen, disabled)" />
      </button>

      <!-- 下拉選單 -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 scale-95"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-95"
      >
        <div v-if="isOpen" :class="dropdownClasses">
          <div
            v-for="(option, index) in availableOptions"
            :key="option.value"
            :class="[
              getOptionClasses(option.value === modelValue, !!option.disabled),
              index === highlightedIndex ? 'bg-slate-100/80' : '',
            ]"
            @click="selectOption(option)"
            @mouseenter="highlightedIndex = index"
          >
            {{ option.label }}
          </div>

          <!-- 無選項時的提示 -->
          <div v-if="availableOptions.length === 0" class="px-4 py-3 text-slate-400 text-center">
            無可選項目
          </div>
        </div>
      </Transition>
    </div>

    <!-- 錯誤訊息 -->
    <div v-if="error && errorMessage" :class="errorMessageClasses">
      {{ errorMessage }}
    </div>
  </div>
</template>
