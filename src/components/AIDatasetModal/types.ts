export interface AIDatasetModalPropTypes {
  isOpen: boolean
  title: string
  size?: 'small' | 'medium' | 'large'
}

export interface AIDatasetModalEmitTypes {
  close: []
  confirm: []
}
