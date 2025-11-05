
export interface Action {
  label?: string
  icon?: string
  twIconConfig?: string
  twButtonConfig?: string
  onlyIcon?: boolean
  onClick?: () => void
}