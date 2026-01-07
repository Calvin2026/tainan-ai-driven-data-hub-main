import { type Ref, ref } from 'vue'

export interface UseAllowedGroupsTableReturnType {
  isAddGroupModalOpen: Ref<boolean>
  handleOpenAddGroupModal: () => void
  handleCloseAddGroupModal: () => void
}

/**
 * AllowedGroupsTable 管理邏輯 composable
 */
export function useAllowedGroupsTable(): UseAllowedGroupsTableReturnType {
  const isAddGroupModalOpen = ref(false)

  const handleOpenAddGroupModal = (): void => {
    isAddGroupModalOpen.value = true
  }

  const handleCloseAddGroupModal = (): void => {
    isAddGroupModalOpen.value = false
  }

  return {
    isAddGroupModalOpen,
    handleOpenAddGroupModal,
    handleCloseAddGroupModal,
  }
}
