<script lang="ts">
  import type { TWord } from "$lib/types/word";
  let { w = $bindable() }: { w: TWord } = $props();

  function hideModal() {
    const dialog = document.getElementById("view-word-dialog");
    w = null as any;
    if (dialog) dialog?.close();
  }

  function renderExample() {
    const word = w?.example ?? "";
    // const htmlStr = w.example?.replaceAll(
    //   word,
    //   `<b class="text-lg">${word}</b>`
    // );
    return word;
  }
</script>

<dialog id="view-word-dialog" class="modal" open>
  <div class="modal-box">
    <div class="card">
      <div class="card-body p-0">
        <div class="flex items-center justify-center flex-col h-20 bg-accent">
          <h2 class="card-title text-black text-2xl">{w.word}</h2>
          <h2 class="text-black text-md">{w.meaning}</h2>
        </div>
        <div class="text-md opacity-70 px-4 bg-base-200">
          <p class="mb-2">Category: <strong>{w.type}</strong></p>
          <p class="mb-2">Created: <strong>{w.created}</strong></p>
          <p class="mb-2">Example:</p>
          <pre class="whitespace-break-spaces">{@html renderExample()}</pre>
        </div>

        <div class="flex justify-end mt-2">
          <button class="btn btn-neutral" onclick={hideModal}>Close</button>
        </div>
      </div>
    </div>
  </div>
</dialog>
