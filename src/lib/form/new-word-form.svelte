<script lang="ts">
  import { vocabStore } from "$lib/utils/vocab-store";

  interface Props {
    id?: string;
    word?: string;
    meaning?: string;
    type?: string;
    example?: string;
    closeModal: () => void;
  }
  let {
    id,
    word = "",
    meaning = "",
    type = "",
    example = "",
    closeModal,
  }: Props = $props();

  let wordTypes = [
    "Noun",
    "Verb",
    "Adjective",
    "Adverb",
    "Pronoun",
    "Preposition",
    "Conjunction",
    "Determiner",
    "Interjection",
    "Phrase/Idiom",
    "Expression",
    "Other",
  ];

  function save(shouldCloseModal = false) {
    if (!word.trim()) return;

    if (!id) {
      const newVocab: any = {
        id: crypto.randomUUID(),
        word,
        meaning,
        type,
        example,
        created: new Date(),
      };
      vocabStore.add(newVocab);
      word = meaning = type = example = "";
    } else {
      vocabStore.updateItem(id, {
        word,
        meaning,
        type,
        example,
      });
    }

    if (shouldCloseModal) {
      closeModal();
    }
  }
</script>

<form>
  <div class="bg-base-100 rounded-lg p-2 w-full">
    <h2 class="text-xl font-bold mb-4">
      {id ? "Edit Vocabulary" : "Add New Vocabulary"}
    </h2>

    <div class="form-control flex flex-col mb-3">
      <label class="label"><span class="label-text">Word</span></label>
      <input
        bind:value={word}
        type="text"
        placeholder="Enter word"
        class="input input-bordered w-full"
      />
    </div>

    <div class="form-control flex flex-col mb-3">
      <label class="label"><span class="label-text">Meaning</span></label>
      <input
        bind:value={meaning}
        type="text"
        placeholder="Meaning in your language"
        class="input input-bordered w-full"
      />
    </div>

    <div class="form-control flex flex-col mb-3">
      <label class="label"><span class="label-text">Category</span></label>
      <select class="w-full select" bind:value={type}>
        <option disabled selected>Select word category</option>
        {#each wordTypes as t}
          <option value={t}>{t}</option>
        {/each}
      </select>
    </div>

    <div class="form-control flex flex-col mb-4">
      <label class="label"
        ><span class="label-text">Example Sentence</span></label
      >
      <textarea
        bind:value={example}
        placeholder="Type a sample sentence"
        class="textarea textarea-bordered w-full"
      ></textarea>
    </div>

    <div class="flex justify-end gap-2">
      <button class="btn btn-neutral" onclick={closeModal}>Close</button>
      <button class="btn btn-primary" onclick={() => save()}>Save</button>
      <button class="btn btn-success" onclick={() => save(true)}
        >Save & Close</button
      >
    </div>
  </div>
</form>
