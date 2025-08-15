<script lang="ts">
  import NewWordForm from "$lib/form/new-word-form.svelte";
  interface Props {
    id?: string;
    word?: string;
    meaning?: string;
    type?: string;
    example?: string;
  }
  let { id = $bindable(), word, meaning, type, example }: Props = $props();

  function hideModal() {
    const dialog = document.getElementById("update-word-dialog");
    id = "";
    if (dialog) dialog?.close();
  }
</script>

<dialog id="update-word-dialog" class="modal" open>
  <div class="modal-box">
    <NewWordForm
      {word}
      {id}
      {meaning}
      {type}
      {example}
      closeModal={hideModal}
    />
  </div>
</dialog>
