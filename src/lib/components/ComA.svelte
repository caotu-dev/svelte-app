<script lang="ts">
  import { userState } from "./state.svelte.js";
  import { commonStore } from "$lib/utils/common-store.js";
</script>

<p>Component A</p>
<p>User name: {$commonStore}</p>
<button
  class="btn btn-xs btn-error text-white"
  onclick={() => {
    commonStore.add();
  }}
>
  change name
</button>
