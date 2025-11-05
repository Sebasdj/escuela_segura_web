import type { Action } from "../utils"

export interface OnRowAction {
  action: Action
  onClick: (row: DataGridRow) => void
}

export interface DataGridConfig {
  columns: string[]
  rows: DataGridRow[]
  actions?: OnRowAction[]
  pageSize: number
}

export interface DataGridRow {
  data: Record<string, unknown>
  cells: DataCell[]
}

export interface DataCell {
  content: string
  customClass?: (cell: DataCell) => string
}

export interface DataGridPage {
  pageNumber: number
  start: number
  end: number
}