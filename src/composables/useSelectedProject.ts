import { ref } from 'vue';

const selectedProjectId = ref<string | null>(null);

export function useSelectedProject() {
  const openProjectModal = (id: string) => {
    selectedProjectId.value = id;
  };

  const closeProjectModal = () => {
    selectedProjectId.value = null;
  };

  return {
    selectedProjectId,
    openProjectModal,
    closeProjectModal,
  };
}
