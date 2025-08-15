<script lang="ts">
  import { vocabStore } from "$lib/utils/vocab-store";

  let { id = $bindable() }: { id: string } = $props();

  function deleteWord() {
    vocabStore.remove(id);
    id = "";
    hideModal();
  }

  function hideModal() {
    const dialog = document.getElementById("delete-word-dialog");
    id = "";
    if (dialog) dialog?.close();
  }
</script>

<dialog id="delete-word-dialog" class="modal" open>
  <div class="modal-box">
    <p>Are your sure you want to delete this word ?</p>
    <div class="flex justify-end gap-2">
      <button class="btn btn-ghost" onclick={hideModal}>Close</button>
      <button class="btn btn-primary" onclick={deleteWord}>Delete</button>
    </div>
  </div>
</dialog>
