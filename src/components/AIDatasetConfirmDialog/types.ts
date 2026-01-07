export type ConfirmDialogTypeType = 'delete' | 'warning' | 'info' | 'success'

export interface AIDatasetConfirmDialogPropTypes {
  isOpen: boolean
  type: ConfirmDialogTypeType
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  isLoading?: boolean
  size?: 'small' | 'medium' | 'large'
}

export interface AIDatasetConfirmDialogEmitTypes {
  close: []
  confirm: []
}
