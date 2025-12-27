<script lang="ts">
	import { SearchBar } from '$lib/components';
	import { getChampions, getItems, getTraits, globalSearch } from '$lib/data';
	import type { ChampionDisplay, ItemDisplay, TraitDisplay } from '$lib/data';
	
	let searchQuery = $state('');
	let champions = $state<ChampionDisplay[]>([]);
	let items = $state<ItemDisplay[]>([]);
	let traits = $state<TraitDisplay[]>([]);
	let loading = $state(true);
	let error = $state<string | null>(null);
	
	// Load initial data
	$effect(() => {
		loadData();
	});
	
	async function loadData() {
		try {
			loading = true;
			const [c, i, t] = await Promise.all([
				getChampions(),
				getItems(),
				getTraits()
			]);
			champions = c;
			items = i;
			traits = t;
		} catch (e) {
			error = e instanceof Error ? e.message : 'Failed to load data';
		} finally {
			loading = false;
		}
	}
	
	// Search results
	let searchResults = $derived(
		searchQuery 
			? globalSearch(champions, items, traits, searchQuery)
			: { champions: [], items: [], traits: [] }
	);
	
	let hasResults = $derived(
		searchResults.champions.length > 0 || 
		searchResults.items.length > 0 || 
		searchResults.traits.length > 0
	);
</script>

<svelte:head>
	<title>TFT Meta - Teamfight Tactics Stats & Data</title>
	<meta name="description" content="Discover TFT meta, champion stats, item builds, team compositions and more." />
</svelte:head>

<div class="page min-h-[calc(100vh-64px)] flex flex-col justify-center">
	<div class="container">
		<!-- Hero Section -->
		<section class="text-center py-12 md:py-20 relative fade-in-up">
			<div class="inline-block mb-4 px-3 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan text-sm font-bold tracking-widest uppercase animate-pulse">
				Set 13 Compatible
			</div>
			
			<h1 class="font-heading font-black text-4xl md:text-7xl mb-4 leading-tight tracking-tight drop-shadow-[0_0_15px_rgba(0,245,255,0.3)]">
				<span class="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-white to-neon-magenta">TFT META</span>
				<br/>
				<span class="text-3xl md:text-5xl text-stroke-thin text-transparent">DATABASE</span>
			</h1>
			
			<p class="text-lg md:text-xl text-text-dim max-w-2xl mx-auto mb-10 font-body leading-relaxed">
				Dominate the convergence with real-time stats, optimal builds, and meta analysis for Teamfight Tactics.
			</p>
			
			<div class="max-w-xl mx-auto relative z-20">
				<div class="relative group">
					<div class="absolute -inset-1 bg-gradient-to-r from-neon-cyan to-neon-magenta rounded-lg opacity-20 group-hover:opacity-40 blur transition duration-500"></div>
					<SearchBar 
						bind:value={searchQuery}
						placeholder="Search any champion, trait, or item..."
					/>
				</div>
				
				<!-- Live Search Dropdown -->
				{#if searchQuery && hasResults}
					<div class="absolute top-full left-0 right-0 mt-2 bg-abyss border border-steel rounded-lg shadow-[0_10px_40px_rgba(0,0,0,0.5)] overflow-hidden z-50 text-left fade-in-up">
						{#if searchResults.champions.length > 0}
							<div class="p-2 border-b border-steel/50">
								<h4 class="text-xs font-bold text-text-muted uppercase px-3 py-2">Champions</h4>
								{#each searchResults.champions.slice(0, 3) as champion}
									<a href="/champions" class="flex items-center gap-3 p-2 rounded hover:bg-slate/50 transition-colors group">
										<div class="w-8 h-8 rounded border border-steel cost-{champion.cost} overflow-hidden">
											<img src={champion.icon} alt="" class="w-full h-full object-cover">
										</div>
										<span class="text-text group-hover:text-neon-cyan transition-colors">{champion.name}</span>
										<span class="ml-auto text-xs text-text-muted">Cost {champion.cost}</span>
									</a>
								{/each}
							</div>
						{/if}
						
						{#if searchResults.items.length > 0}
							<div class="p-2 border-b border-steel/50">
								<h4 class="text-xs font-bold text-text-muted uppercase px-3 py-2">Items</h4>
								{#each searchResults.items.slice(0, 3) as item}
									<a href="/items" class="flex items-center gap-3 p-2 rounded hover:bg-slate/50 transition-colors group">
										<div class="w-8 h-8 rounded border border-steel bg-obsidian p-0.5 overflow-hidden">
											<img src={item.icon} alt="" class="w-full h-full object-cover">
										</div>
										<span class="text-text group-hover:text-neon-cyan transition-colors">{item.name}</span>
									</a>
								{/each}
							</div>
						{/if}
						
						{#if searchResults.traits.length > 0}
							<div class="p-2">
								<h4 class="text-xs font-bold text-text-muted uppercase px-3 py-2">Traits</h4>
								{#each searchResults.traits.slice(0, 3) as trait}
									<a href="/traits" class="flex items-center gap-3 p-2 rounded hover:bg-slate/50 transition-colors group">
										<div class="w-8 h-8 rounded bg-obsidian p-1 flex items-center justify-center">
											<img src={trait.icon} alt="" class="w-full h-full object-contain">
										</div>
										<span class="text-text group-hover:text-neon-cyan transition-colors">{trait.name}</span>
									</a>
								{/each}
							</div>
						{/if}
						
						<div class="bg-obsidian p-2 text-center border-t border-steel text-xs text-text-muted italic">
							Press enter to see all results
						</div>
					</div>
				{/if}
			</div>
		</section>
		
		<!-- Quick Stats -->
		{#if !loading && !error}
			<section class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-16 stagger z-10 relative">
				<a href="/champions" class="gaming-card p-6 text-center group hover:bg-slate/30 fade-in-up">
					<div class="text-4xl md:text-5xl font-heading font-bold text-neon-cyan mb-2 group-hover:scale-110 transition-transform duration-300">
						{champions.length}
					</div>
					<div class="text-sm uppercase tracking-widest text-text-dim">Champions</div>
				</a>
				<a href="/items" class="gaming-card p-6 text-center group hover:bg-slate/30 fade-in-up">
					<div class="text-4xl md:text-5xl font-heading font-bold text-neon-magenta mb-2 group-hover:scale-110 transition-transform duration-300">
						{items.length}
					</div>
					<div class="text-sm uppercase tracking-widest text-text-dim">Items</div>
				</a>
				<a href="/traits" class="gaming-card p-6 text-center group hover:bg-slate/30 fade-in-up">
					<div class="text-4xl md:text-5xl font-heading font-bold text-neon-gold mb-2 group-hover:scale-110 transition-transform duration-300">
						{traits.length}
					</div>
					<div class="text-sm uppercase tracking-widest text-text-dim">Traits</div>
				</a>
				<a href="/comps" class="gaming-card p-6 text-center group hover:bg-slate/30 fade-in-up">
					<div class="text-4xl md:text-5xl font-heading font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">
						30+
					</div>
					<div class="text-sm uppercase tracking-widest text-text-dim">Meta Comps</div>
				</a>
			</section>
			
			<!-- Feature Cards -->
			<section class="max-w-4xl mx-auto">
				<div class="grid md:grid-cols-2 gap-6 stagger">
					<a href="/comps" class="gaming-card p-6 flex items-center gap-6 group hover:-translate-y-1 fade-in-up">
						<div class="w-16 h-16 rounded-xl bg-neon-cyan/20 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300">
							🏆
						</div>
						<div>
							<h3 class="font-heading font-bold text-xl mb-1 group-hover:text-neon-cyan transition-colors">Meta Tier List</h3>
							<p class="text-text-dim text-sm">Real-time win rates and top comps from MetaTFT API.</p>
						</div>
					</a>
					
					<a href="/champions" class="gaming-card p-6 flex items-center gap-6 group hover:-translate-y-1 fade-in-up">
						<div class="w-16 h-16 rounded-xl bg-neon-magenta/20 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300">
							📊
						</div>
						<div>
							<h3 class="font-heading font-bold text-xl text-white mb-1 group-hover:text-neon-magenta transition-colors">Champion Stats</h3>
							<p class="text-text-dim text-sm">Detailed ability info, mana costs, and recommended items.</p>
						</div>
						
					</a>
				</div>
			</section>
		{/if}
	</div>
</div>

<style>
	.text-stroke-thin {
		-webkit-text-stroke: 1px rgba(255, 255, 255, 0.3);
	}
</style>
