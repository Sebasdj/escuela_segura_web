// import type { DataGridRow } from "@/components/table/DataGrid"
import type { Action } from "@/components/utils"

export const icons = {
  show: 'show.svg',
  edit: 'edit.svg',
  delete: 'delete.svg',
  add: 'add.svg',
  clean: 'clean.svg'
}

export const COMMON_ACTIONS: {
  SHOW: Action
  EDIT: Action
  DELETE: Action
  CLEAN: Action
  SUBMIT: Action
}= {
  SHOW: {
    icon: icons.show,
    label: 'Vista detallada',
    twButtonConfig: 'bg-blue-light-pj hover:bg-blue-pj text-white'
  },
  EDIT: {
    icon: icons.edit,
    label: 'Editar',
    twButtonConfig: 'bg-orange-dark-pj hover:bg-orange-400 text-white'
  },
  DELETE: {
    icon: icons.delete,
    label: 'Eliminar registro',
    twButtonConfig: 'bg-red-dark-pj hover:bg-red-soft-pj text-white'
  },
  CLEAN: {
    icon: icons.clean,
    label: 'Limpiar',
    twButtonConfig: 'border bg-gray-pale-pj hover:bg-gray-200 '
  },
  SUBMIT: {
    label: 'Enviar',
    twButtonConfig: 'bg-sky-600 hover:bg-sky-700 text-white'
  }
}