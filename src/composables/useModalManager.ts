// composables/useModalManager.ts
import { reactive, type UnwrapRef } from 'vue'

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const modalTypes = {
  detail: 'detail',
  edit: 'edit',
  delete: 'delete',
  add: 'add'
} as const

type ModalType = typeof modalTypes[keyof typeof modalTypes]

export function useModalManager<T>() {
  const modals = reactive<{
    [key in ModalType]: { isActive: boolean; data: T | null }
  }>({
    detail: { isActive: false, data: null },
    edit:   { isActive: false, data: null },
    delete: { isActive: false, data: null },
    add:    { isActive: false, data: null },
  })

  function openModal(type: ModalType, data: UnwrapRef<T> | null = null) {
    modals[type].isActive = true
    modals[type].data = data
  }

  function closeModal(type: ModalType) {
    modals[type].isActive = false
    modals[type].data = null
  }

  return { modals, openModal, closeModal }
}
