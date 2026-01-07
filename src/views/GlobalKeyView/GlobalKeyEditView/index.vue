<script setup lang="ts">
/**
 * @description 全域鍵值編輯頁面
 *
 * 功能包含：
 * - 全域鍵值新增功能
 * - 全域鍵值編輯功能
 * - 鍵值屬性設定 (名稱、鍵值、描述等)
 * - 表單驗證和儲存功能
 * - 響應式設計支援
 *
 * @routes 路由說明
 *   - /global-key/create: 新增模式
 *   - /global-key/edit/:id: 編輯模式 (id 為全域鍵值 ID)
 */
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

import AIDatasetButton from '@/components/AIDatasetButton/index.vue'
import AIDatasetInput from '@/components/AIDatasetInput/index.vue'
import AIDatasetPageTitle from '@/components/AIDatasetPageTitle/index.vue'
import AIDatasetRadio from '@/components/AIDatasetRadio/index.vue'
import { formatCreatedAt } from '@/utils/dateUtils'
import { useGlobalKeyEdit } from '@/views/GlobalKeyView/GlobalKeyEditView/composables/useGlobalKeyEdit'
import { useGlobalKeyEditMode } from '@/views/GlobalKeyView/GlobalKeyEditView/composables/useGlobalKeyEditMode'
import { STATUS_OPTIONS } from '@/views/GlobalKeyView/GlobalKeyEditView/constants'

defineOptions({
  name: 'GlobalKeyEditView',
})

const router = useRouter()

const { isCreateMode, isEditMode, pageTitle, submitButtonText, globalKeyId } =
  useGlobalKeyEditMode()

const {
  isLoading,
  globalKey,
  loadGlobalKey,
  createGlobalKey,
  updateGlobalKey,
  name,
  nameError,
  handleNameBlur,
  key,
  keyError,
  handleKeyBlur,
  description,
  descriptionError,
  handleDescriptionBlur,
  status,
} = useGlobalKeyEdit()

const saveGlobalKey = async () => {
  if (isCreateMode.value) {
    await createGlobalKey()
  } else if (globalKeyId.value) {
    await updateGlobalKey(globalKeyId.value)
  }
}

const goBack = () => {
  router.push({ name: 'globalKeyList' })
}

onMounted(async () => {
  if (isEditMode.value && globalKeyId.value) {
    const success = await loadGlobalKey(globalKeyId.value)
    if (!success) {
      router.push({ name: 'globalKeyList' })
    }
  }
})
</script>

<template>
  <div>
    <!-- Page Title -->
    <div class="px-6 pt-6 pb-4">
      <AIDatasetPageTitle :text="pageTitle" />
    </div>

    <div class="px-6 py-4 space-y-8">
      <!-- 全域欄位基本資訊表單 -->
      <div
        class="bg-white/50 backdrop-blur-lg border border-white/40 rounded-3xl shadow-xl shadow-black/5 p-8"
      >
        <h2 class="text-lg font-semibold text-slate-600 mb-6">欄位資訊</h2>

        <div class="space-y-6">
          <!-- 欄位名稱 -->
          <div>
            <AIDatasetInput
              v-model="name"
              label="欄位名稱"
              placeholder="請輸入欄位名稱 (例: 使用者姓名)"
              size="full"
              :disabled="isLoading"
              :error="nameError"
              required
              @blur="handleNameBlur"
            />
          </div>

          <!-- 欄位鍵值 -->
          <div>
            <AIDatasetInput
              v-model="key"
              label="欄位鍵值"
              placeholder="請輸入欄位鍵值 (例: user_name)"
              size="full"
              :disabled="isLoading"
              :error="keyError"
              required
              @blur="handleKeyBlur"
            />
            <div class="mt-1 text-xs text-slate-500">
              只能包含英文字母、數字和底線，且開頭必須是字母或底線
            </div>
          </div>

          <!-- 欄位描述 -->
          <div>
            <AIDatasetInput
              v-model="description"
              label="欄位描述"
              placeholder="請輸入欄位描述"
              size="full"
              :disabled="isLoading"
              :error="descriptionError"
              @blur="handleDescriptionBlur"
            />
          </div>

          <!-- 狀態選擇 -->
          <div>
            <AIDatasetRadio
              v-model="status"
              label="狀態"
              :options="STATUS_OPTIONS"
              :disabled="isLoading"
              direction="horizontal"
            />
          </div>

          <!-- 編輯模式額外資訊 -->
          <div v-if="isEditMode && globalKey">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">建立時間</label>
              <div class="bg-gray-100/50 rounded-2xl px-4 py-3 text-slate-600">
                {{ formatCreatedAt(globalKey.createdAt) }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 操作按鈕 -->
      <div class="flex justify-end space-x-4">
        <AIDatasetButton size="medium" text="取消" @click="goBack" :disabled="isLoading" />
        <AIDatasetButton
          size="medium"
          variant="success"
          :text="submitButtonText"
          @click="saveGlobalKey"
          :disabled="isLoading"
        />
      </div>
    </div>
  </div>
</template>
