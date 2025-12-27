<script lang="ts">
	import { TraitCard, SearchBar } from '$lib/components';
	import { getTraits, searchTraits } from '$lib/data';
	import type { TraitDisplay } from '$lib/data';
	
	let searchQuery = $state('');
	let traits = $state<TraitDisplay[]>([]);
	let loading = $state(true);
	let error = $state<string | null>(null);
	
	$effect(() => {
		loadData();
	});
	
	async function loadData() {
		try {
			loading = true;
			traits = await getTraits();
		} catch (e) {
			error = e instanceof Error ? e.message : 'Failed to load traits';
		} finally {
			loading = false;
		}
	}
	
	// Filter and search traits
	let filteredTraits = $derived(() => {
		if (!searchQuery) return traits;
		return searchTraits(traits, searchQuery);
	});
</script>

<svelte:head>
	<title>Traits - TFT Meta</title>
	<meta name="description" content="Explore all TFT traits and their synergy breakpoints" />
</svelte:head>

<div class="page">
	<div class="container">
		<header class="page-header relative mb-8">
			<div class="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
				<div class="fade-in-up">
					<h1 class="page-title text-glow-cyan">Trait Synergies</h1>
					<p class="page-subtitle">Set 13 Classes & Origins</p>
				</div>
				<div class="w-full md:w-auto fade-in-up" style="animation-delay: 0.1s">
					<SearchBar 
						bind:value={searchQuery}
						placeholder="Search traits..."
					/>
				</div>
			</div>
		</header>
		
		<!-- Traits Grid -->
		{#if loading}
			<div class="flex flex-col items-center justify-center py-24 fade-in-up">
				<div class="loading-spinner mb-6"></div>
				<p class="text-text-muted font-body text-lg">Loading traits data...</p>
			</div>
		{:else if error}
			<div class="gaming-card p-12 text-center fade-in-up">
				<div class="text-6xl mb-4">⚠️</div>
				<h3 class="font-heading text-xl text-danger mb-2">Failed to Load</h3>
				<p class="text-text-dim mb-6">{error}</p>
				<button class="btn btn-primary" onclick={loadData}>Retry</button>
			</div>
		{:else if filteredTraits().length === 0}
			<div class="empty-state gaming-card fade-in-up">
				<div class="empty-state-icon">🔍</div>
				<p>No traits found matching "{searchQuery}"</p>
			</div>
		{:else}
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger">
				{#each filteredTraits() as trait, i (trait.id)}
					<div class="fade-in-up h-full" style="animation-delay: {Math.min(i * 0.03, 0.5)}s">
						<TraitCard {trait} />
					</div>
				{/each}
			</div>
		{/if}
	</div>
</div>
