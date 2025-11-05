// useClickOutside.ts

import { onMounted, onUnmounted, type Ref } from 'vue';

/**
 * Hook para detectar clics fuera de un elemento.
 * @param elementRef Una referencia reactiva al elemento DOM.
 * @param callback La función a ejecutar al detectar un clic fuera.
 */
export function useClickOutside(
  elementRef: Ref<HTMLElement | null>,
  callback: () => void
) {
  const handleClick = (event: MouseEvent) => {
    const targetNode = event.target as Node;
    const el = elementRef.value;

    // Verifica que el elemento exista y que el clic no esté dentro
    if (el && !el.contains(targetNode)) {
      callback();
    }
  };

  onMounted(() => {
    document.addEventListener('click', handleClick);
  });

  onUnmounted(() => {
    document.removeEventListener('click', handleClick);
  });
}