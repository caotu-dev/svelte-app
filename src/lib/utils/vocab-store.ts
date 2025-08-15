// src/lib/vocabStore.ts
import { writable } from "svelte/store";

export interface Vocab {
  id: string;
  word: string;
  meaning: string;
  type: string;
  example?: string;
}

function createVocabStore() {
  // Load from localStorage (only in browser)
  const loadInitial = (): Vocab[] => {
    if (typeof localStorage === "undefined") return [];
    const stored = localStorage.getItem("vocabList");
    return stored ? JSON.parse(stored) : [];
  };

  const { subscribe, set, update } = writable<Vocab[]>(loadInitial());

  // Save to localStorage
  const save = (items: Vocab[]) => {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("vocabList", JSON.stringify(items));
    }
  };

  return {
    subscribe,
    add: (vocab: Vocab) =>
      update((items) => {
        const newItems = [...items, vocab];
        save(newItems);
        return newItems;
      }),
    remove: (id: string) =>
      update((items) => {
        const newItems = items.filter((v) => v.id !== id);
        save(newItems);
        return newItems;
      }),
    updateItem: (id: string, updated: Partial<Vocab>) =>
      update((items) => {
        const newItems = items.map((v) =>
          v.id === id ? { ...v, ...updated } : v
        );
        save(newItems);
        return newItems;
      }),
    reset: () => {
      save([]);
      set([]);
    },
  };
}

export const vocabStore = createVocabStore();
