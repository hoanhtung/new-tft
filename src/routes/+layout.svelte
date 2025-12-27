<script lang="ts">
	import './layout.css';
	import '../app.css';
	import { Nav } from '$lib/components';

	interface Props { children: import('svelte').Snippet }

	let { children }: Props = $props();
</script>

<Nav /><main>{@render children()}</main>

<style>
	main {
		min-height: calc(100vh - 60px);
	}
</style>
