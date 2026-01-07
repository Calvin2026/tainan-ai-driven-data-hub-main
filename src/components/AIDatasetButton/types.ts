export interface AIDatasetButtonPropTypes {
  size?: 'small' | 'medium' | 'full'
  variant?: 'default' | 'success' | 'danger'
  type?: 'button' | 'submit'
  icon?: unknown
  text?: string
  disabled?: boolean
}

export interface AIDatasetButtonEmitTypes {
  click: [event: MouseEvent]
}
