import { writable } from "svelte/store";

function createCommonStore() {
  const { subscribe, update } = writable(0);

  return { subscribe, add: () => update((count) => count + 1) };
}

export const commonStore = createCommonStore();
