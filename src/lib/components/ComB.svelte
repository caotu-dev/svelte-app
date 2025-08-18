<script lang="ts">
  import { userState } from "./state.svelte.js";
  import { commonStore } from "$lib/utils/common-store.js";
</script>

<p>Component B</p>
<p>User name: {userState.name}</p>
<p>User name: {$commonStore}</p>
