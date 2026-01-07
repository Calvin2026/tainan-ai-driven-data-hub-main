import type { Component } from 'vue'

import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  XCircleIcon,
} from '@heroicons/vue/24/outline'

import type { ConfirmDialogTypeType } from '@/components/AIDatasetConfirmDialog/types'

export interface ConfirmDialogConfigType {
  icon: Component
  iconColor: string
  confirmButtonVariant: 'danger' | 'success' | 'default'
}

export const CONFIRM_DIALOG_CONFIG: Record<ConfirmDialogTypeType, ConfirmDialogConfigType> = {
  delete: {
    icon: XCircleIcon,
    iconColor: 'text-red-600',
    confirmButtonVariant: 'danger',
  },
  warning: {
    icon: ExclamationTriangleIcon,
    iconColor: 'text-amber-600',
    confirmButtonVariant: 'danger',
  },
  info: {
    icon: InformationCircleIcon,
    iconColor: 'text-blue-600',
    confirmButtonVariant: 'default',
  },
  success: {
    icon: CheckCircleIcon,
    iconColor: 'text-green-600',
    confirmButtonVariant: 'success',
  },
}

export const DEFAULT_CONFIRM_TEXT = '確認'
export const DEFAULT_CANCEL_TEXT = '取消'
