<script lang="ts">
	import { ChampionCard, SearchBar } from '$lib/components';
	import { getChampions, searchChampions } from '$lib/data';
	import type { ChampionDisplay } from '$lib/data';
	
	let searchQuery = $state('');
	let costFilter = $state<number | null>(null);
	let champions = $state<ChampionDisplay[]>([]);
	let loading = $state(true);
	let error = $state<string | null>(null);
	
	$effect(() => {
		loadData();
	});
	
	async function loadData() {
		try {
			loading = true;
			champions = await getChampions();
		} catch (e) {
			error = e instanceof Error ? e.message : 'Failed to load champions';
		} finally {
			loading = false;
		}
	}
	
	// Filter and search champions
	let filteredChampions = $derived(() => {
		let result = champions;
		
		// Apply cost filter
		if (costFilter !== null) {
			result = result.filter(c => c.cost === costFilter);
		}
		
		// Apply search
		if (searchQuery) {
			result = searchChampions(result, searchQuery);
		}
		
		return result;
	});
	
	function toggleCostFilter(cost: number) {
		costFilter = costFilter === cost ? null : cost;
	}
	
	function getCostCount(cost: number): number {
		return champions.filter(c => c.cost === cost).length;
	}
</script>

<svelte:head>
	<title>Champions - TFT Meta</title>
	<meta name="description" content="Browse all TFT champions by cost and traits" />
</svelte:head>

<div class="page">
	<div class="container">
		<header class="page-header relative mb-8">
			<div class="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
				<div class="fade-in-up">
					<h1 class="page-title text-glow-cyan">Champion Database</h1>
					<p class="page-subtitle">Browse {champions.length} units from Set 13</p>
				</div>
				
				<div class="w-full md:w-auto fade-in-up" style="animation-delay: 0.1s">
					<SearchBar 
						bind:value={searchQuery}
						placeholder="Search by name or trait..."
					/>
				</div>
			</div>
		</header>
		
		<!-- Filters -->
		<div class="flex flex-wrap gap-2 mb-8 fade-in-up" style="animation-delay: 0.15s">
			<button 
				class="filter-btn {costFilter === null ? 'active' : ''}"
				onclick={() => costFilter = null}
			>
				All Costs
			</button>
			{#each [1, 2, 3, 4, 5] as cost}
				<button 
					class="filter-btn flex items-center gap-2 {costFilter === cost ? 'active' : ''}"
					onclick={() => toggleCostFilter(cost)}
				>
					<span class="cost cost-{cost} w-5 h-5 text-xs shadow-none">{cost}</span>
					<span>Cost {cost}</span>
					<span class="opacity-50 text-xs">({getCostCount(cost)})</span>
				</button>
			{/each}
		</div>
		
		<!-- Champions Grid -->
		{#if loading}
			<div class="flex flex-col items-center justify-center py-24 fade-in-up">
				<div class="loading-spinner mb-6"></div>
				<p class="text-text-muted font-body text-lg">Loading champions data...</p>
			</div>
		{:else if error}
			<div class="gaming-card p-12 text-center fade-in-up">
				<div class="text-6xl mb-4">⚠️</div>
				<h3 class="font-heading text-xl text-danger mb-2">Failed to Load</h3>
				<p class="text-text-dim mb-6">{error}</p>
				<button class="btn btn-primary" onclick={loadData}>Retry</button>
			</div>
		{:else if filteredChampions().length === 0}
			<div class="empty-state gaming-card fade-in-up">
				<div class="empty-state-icon">🔍</div>
				<p>No champions found matching "{searchQuery}"</p>
				{#if costFilter}
					<button class="btn btn-secondary mt-4" onclick={() => costFilter = null}>
						Clear Cost Filter
					</button>
				{/if}
			</div>
		{:else}
			<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 stagger">
				{#each filteredChampions() as champion, i (champion.id)}
					<div class="fade-in-up h-full" style="animation-delay: {Math.min(i * 0.03, 0.5)}s">
						<ChampionCard {champion} />
					</div>
				{/each}
			</div>
		{/if}
	</div>
</div>
