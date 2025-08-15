<script lang="ts">
  import { userState } from "./state.svelte.js";
</script>

<p>Component A</p>
<p>User name: {userState.name}</p>
<button
  onclick={() => {
    userState.name = "new name";
  }}
>
  change name
</button>
