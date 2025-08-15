<!-- This is page layout of quiz page only -->
<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>MeVocab - Quiz</title>
</svelte:head>


{@render children?.()}
