<script lang="ts">
	import { ItemCard, SearchBar } from '$lib/components';
	import { getItems, searchItems } from '$lib/data';
	import type { ItemDisplay } from '$lib/data';
	
	let searchQuery = $state('');
	let showComponents = $state<boolean | null>(null);
	let items = $state<ItemDisplay[]>([]);
	let loading = $state(true);
	let error = $state<string | null>(null);
	
	$effect(() => {
		loadData();
	});
	
	async function loadData() {
		try {
			loading = true;
			items = await getItems();
		} catch (e) {
			error = e instanceof Error ? e.message : 'Failed to load items';
		} finally {
			loading = false;
		}
	}
	
	// Filter and search items
	let filteredItems = $derived(() => {
		let result = items;
		
		// Apply component filter
		if (showComponents === true) {
			result = result.filter(i => i.isComponent);
		} else if (showComponents === false) {
			result = result.filter(i => !i.isComponent);
		}
		
		// Apply search
		if (searchQuery) {
			result = searchItems(result, searchQuery);
		}
		
		return result;
	});
	
	// Separate components and completed items
	let components = $derived(items.filter(i => i.isComponent));
	let completed = $derived(items.filter(i => !i.isComponent));
</script>

<svelte:head>
	<title>Items - TFT Meta</title>
	<meta name="description" content="Browse all TFT items and their recipes" />
</svelte:head>

<div class="page">
	<div class="container">
		<header class="page-header relative mb-8">
			<div class="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
				<div class="fade-in-up">
					<h1 class="page-title text-glow-cyan">Item Database</h1>
					<p class="page-subtitle">Build recipes and stats</p>
				</div>
				<div class="w-full md:w-auto fade-in-up" style="animation-delay: 0.1s">
					<SearchBar 
						bind:value={searchQuery}
						placeholder="Search items..."
					/>
				</div>
			</div>
		</header>
		
		<!-- Filters -->
		<div class="flex flex-wrap gap-2 mb-8 fade-in-up" style="animation-delay: 0.15s">
			<button 
				class="filter-btn {showComponents === null ? 'active' : ''}"
				onclick={() => showComponents = null}
			>
				All Items <span class="ml-1 opacity-60">({items.length})</span>
			</button>
			<button 
				class="filter-btn {showComponents === true ? 'active' : ''}"
				onclick={() => showComponents = true}
			>
				Components <span class="ml-1 opacity-60">({components.length})</span>
			</button>
			<button 
				class="filter-btn {showComponents === false ? 'active' : ''}"
				onclick={() => showComponents = false}
			>
				Completed <span class="ml-1 opacity-60">({completed.length})</span>
			</button>
		</div>
		
		<!-- Items Grid -->
		{#if loading}
			<div class="flex flex-col items-center justify-center py-24 fade-in-up">
				<div class="loading-spinner mb-6"></div>
				<p class="text-text-muted font-body text-lg">Loading item data...</p>
			</div>
		{:else if error}
			<div class="gaming-card p-12 text-center fade-in-up">
				<div class="text-6xl mb-4">⚠️</div>
				<h3 class="font-heading text-xl text-danger mb-2">Failed to Load</h3>
				<p class="text-text-dim mb-6">{error}</p>
				<button class="btn btn-primary" onclick={loadData}>Retry</button>
			</div>
		{:else if filteredItems().length === 0}
			<div class="empty-state gaming-card fade-in-up">
				<div class="empty-state-icon">🔍</div>
				<p>No items found matching your search</p>
			</div>
		{:else}
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 stagger">
				{#each filteredItems() as item, i (item.id)}
					<div class="fade-in-up h-full" style="animation-delay: {Math.min(i * 0.03, 0.5)}s">
						<ItemCard {item} />
					</div>
				{/each}
			</div>
		{/if}
	</div>
</div>
