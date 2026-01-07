export interface AIDatasetTextareaPropTypes {
  size?: 'small' | 'medium' | 'full'
  label?: string
  placeholder?: string
  modelValue?: string
  disabled?: boolean
  id?: string
  rows?: number
  error?: string
  required?: boolean
}

export interface AIDatasetTextareaEmitTypes {
  input: [value: string]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  'update:modelValue': [value: string]
}
