<script lang="ts">
  import { fade, fly } from "svelte/transition";
  import { flip } from "svelte/animate";
  import AddWordBtn from "$lib/layouts/add-word-btn.svelte";

  import UpdateWordDialog from "$lib/dialogs/update-word-dialog.svelte";
  import DeleteWordDialog from "$lib/dialogs/delete-word-dialog.svelte";
  import ViewWordDialog from "$lib/dialogs/view-word-dialog.svelte";

  import type { TWord } from "$lib/types/word";
  import { vocabStore } from "$lib/utils/vocab-store";
  import ComA from "$lib/components/ComA.svelte";
  import ComB from "$lib/components/ComB.svelte";
  let search = "";
  // derived list filtered by search text
  $: filteredVocab = $vocabStore.filter((v) =>
    v.word.toLowerCase().includes(search.toLowerCase())
  );

  // Handle update
  let selectedId = "";
  let selectedItem: TWord;
  let selectedViewItem: TWord;

  // Handle delete
  let selectedDeleteId = "";
</script>

{#if selectedId}
  <UpdateWordDialog
    bind:id={selectedId}
    word={selectedItem.word}
    meaning={selectedItem.meaning}
    type={selectedItem.type}
    example={selectedItem.example}
  />
{/if}

{#if selectedDeleteId}
  <DeleteWordDialog bind:id={selectedDeleteId} />
{/if}

{#if selectedViewItem}
  <ViewWordDialog bind:w={selectedViewItem} />
{/if}

<div class="p-4">
  <input
    type="text"
    placeholder="Search word..."
    class="input input-bordered w-full mb-4"
    bind:value={search}
  />

  {#each filteredVocab as w, index (w)}
    <div
      animate:flip={{ duration: 400 }}
      tabIndex={0}
      class="card bg-base-200 shadow-md mb-4"
      role="button"
      onclick={() => (selectedViewItem = w)}
    >
      <div class="card-body p-0">
        <div class="flex items-center justify-center flex-col h-20 bg-accent">
          <h2 class="card-title text-black text-2xl">{w.word}</h2>
          <h2 class="text-black text-md">{w.meaning}</h2>
        </div>
        <div class="flex justify-between text-sm opacity-70 mt-2 px-4">
          <span>Category: <strong>{w.type}</strong></span>
          <div class="flex gap-2">
            <button class="btn btn-xs btn-info">Archive</button>
            <button
              class="btn btn-xs btn-secondary"
              onclick={(e) => {
                e.stopPropagation();
                selectedId = w.id;
                selectedItem = w;
              }}>Edit</button
            >
            <button
              class="btn btn-xs btn-error text-white"
              onclick={(e) => {
                e.stopPropagation();
                selectedDeleteId = w.id;
              }}>Delete</button
            >
          </div>
        </div>
      </div>
    </div>
  {/each}
</div>

<AddWordBtn />
