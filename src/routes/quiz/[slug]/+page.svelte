<script lang="ts">
  import type { PageProps } from "./$types";

  let { data }: PageProps = $props();
</script>

<h1>This is quiz page</h1>
<h1>{data.post.title}</h1>
<div>{@html data.post.content}</div>
