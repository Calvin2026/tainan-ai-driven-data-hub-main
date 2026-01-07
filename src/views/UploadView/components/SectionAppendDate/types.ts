export interface SectionAppendDatePropTypes {
  modelValue?: string
  error?: string
}

export interface SectionAppendDateEmitTypes {
  'update:modelValue': [value: string]
  blur: [event: FocusEvent]
}
