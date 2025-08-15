<script lang="ts">
  import NewWordForm from "$lib/form/new-word-form.svelte";

  function toggleModal() {
    const dialog = document.getElementById("new-word-dialog");
    if (dialog) dialog?.showModal();
  }

  function hideModal() {
    const dialog = document.getElementById("new-word-dialog");
    if (dialog) dialog?.close();
  }
</script>

<button
  onclick={toggleModal}
  class="btn btn-primary btn-circle fixed bottom-20 right-6 text-2xl btn-xl"
  >+</button
>

<dialog id="new-word-dialog" class="modal">
  <div class="modal-box">
    <NewWordForm closeModal={hideModal} />
  </div>
</dialog>
