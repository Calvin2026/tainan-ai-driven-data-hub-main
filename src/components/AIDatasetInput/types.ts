export interface AIDatasetInputPropTypes {
  type?: 'text' | 'password' | 'email' | 'number' | 'tel' | 'url' | 'date'
  size?: 'small' | 'medium' | 'full'
  label?: string
  placeholder?: string
  modelValue?: string
  disabled?: boolean
  id?: string
  rightIcon?: unknown
  error?: string
  required?: boolean
  autocomplete?:
    | 'off'
    | 'on'
    | 'name'
    | 'email'
    | 'username'
    | 'new-password'
    | 'current-password'
    | 'one-time-code'
    | 'organization-title'
    | 'organization'
    | 'street-address'
    | 'country'
    | 'country-name'
    | 'postal-code'
    | 'cc-name'
    | 'cc-number'
    | 'cc-exp'
    | 'cc-csc'
    | 'tel'
    | 'tel-national'
    | 'url'
}

export interface AIDatasetInputEmitTypes {
  input: [value: string]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  rightIconClick: [event: MouseEvent]
  'update:modelValue': [value: string]
}
