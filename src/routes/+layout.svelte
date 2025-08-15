<!-- This is base layout of whole app -->
<script lang="ts">
	import "../app.css";
	import favicon from '$lib/assets/favicon.svg';
	import Header from "$lib/layouts/header.svelte";
	import Dock from "$lib/layouts/dock.svelte";

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>MeVocab</title>
</svelte:head>

<Header />

{@render children?.()}


<Dock />