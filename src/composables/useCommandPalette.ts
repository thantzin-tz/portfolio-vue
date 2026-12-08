import { ref } from 'vue';

const isPaletteOpen = ref(false);

export function useCommandPalette() {
  const openPalette = () => {
    isPaletteOpen.value = true;
  };

  const closePalette = () => {
    isPaletteOpen.value = false;
  };

  const togglePalette = () => {
    isPaletteOpen.value = !isPaletteOpen.value;
  };

  return {
    isPaletteOpen,
    openPalette,
    closePalette,
    togglePalette,
  };
}
