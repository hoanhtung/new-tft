<script lang="ts">
	import { CompRow, CompDetail } from '$lib/components';
	import { fetchMetaTFTComps, clearMetaTFTCache } from '$lib/data/metatft-api';
	import type { Composition } from '$lib/data/comp-types';
	import { onMount } from 'svelte';
	import { i18n } from '$lib/i18n';
	
	// State
	let comps = $state<Composition[]>([]);
	let loading = $state(true);
	let error = $state<string | null>(null);
	let expandedCompId = $state<string | null>(null);
	let tierFilter = $state<'all' | 'S' | 'A' | 'B' | 'C'>('all');
	
	// Load comps on mount
	onMount(async () => {
		await loadComps();
	});
	
	async function loadComps() {
		loading = true;
		error = null;
		try {
			comps = await fetchMetaTFTComps();
		} catch (e) {
			error = e instanceof Error ? e.message : 'Failed to load compositions';
		} finally {
			loading = false;
		}
	}
	
	async function refreshComps() {
		clearMetaTFTCache();
		await loadComps();
	}
	
	function toggleComp(compId: string) {
		expandedCompId = expandedCompId === compId ? null : compId;
	}
	
	let filteredComps = $derived(() => {
		if (tierFilter === 'all') return comps;
		return comps.filter(c => c.tier === tierFilter);
	});
	
	function getTierCount(tier: string): number {
		return comps.filter(c => c.tier === tier).length;
	}
</script>

<svelte:head>
	<title>Compositions - TFT Meta</title>
	<meta name="description" content="Top team compositions for TFT from MetaTFT" />
</svelte:head>

<div class="page">
	<div class="container">
		<!-- Hero Header -->
		<header class="page-header relative">
			<div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
				<div class="fade-in-up">
					<h1 class="page-title text-glow-cyan">{$i18n('comps.title')}</h1>
					<p class="page-subtitle flex items-center gap-2">
						<span class="w-2 h-2 rounded-full bg-success animate-pulse"></span>
						{$i18n('comps.subtitle')}
					</p>
				</div>
				<button 
					class="btn btn-secondary fade-in-up"
					style="animation-delay: 0.1s"
					onclick={refreshComps} 
					disabled={loading}
				>
					<span class="{loading ? 'animate-spin' : ''}">🔄</span>
					{loading ? $i18n('comps.loading') : $i18n('comps.refresh')}
				</button>
			</div>
		</header>
		
		{#if loading}
			<div class="flex flex-col items-center justify-center py-24 fade-in-up">
				<div class="loading-spinner mb-6"></div>
				<p class="text-text-muted font-body text-lg">Fetching latest compositions...</p>
			</div>
		{:else if error}
			<div class="gaming-card p-12 text-center fade-in-up">
				<div class="text-6xl mb-4">⚠️</div>
				<h3 class="font-heading text-xl text-danger mb-2" style="-webkit-text-fill-color: var(--color-danger);">Connection Error</h3>
				<p class="text-text-dim mb-6">{error}</p>
				<button class="btn btn-primary" onclick={loadComps}>Try Again</button>
			</div>
		{:else}
			<!-- Tier Filters -->
			<div class="filters fade-in-up" style="animation-delay: 0.15s">
				<button 
					class="filter-btn {tierFilter === 'all' ? 'active' : ''}"
					onclick={() => tierFilter = 'all'}
				>
					{$i18n('comps.all')} <span class="ml-1 opacity-60">({comps.length})</span>
				</button>
				{#each [
					{ tier: 'S', color: 'tier-S' },
					{ tier: 'A', color: 'tier-A' },
					{ tier: 'B', color: 'tier-B' },
					{ tier: 'C', color: 'tier-C' }
				] as { tier, color }}
					{@const count = getTierCount(tier)}
					{#if count > 0}
						<button 
							class="filter-btn {color} {tierFilter === tier ? 'active' : ''}"
							onclick={() => tierFilter = tier as any}
						>
							{tier}-Tier <span class="ml-1 opacity-60">({count})</span>
						</button>
					{/if}
				{/each}
			</div>
			
			<!-- Stats Legend -->
			<div class="gaming-card p-3 mb-6 flex flex-wrap items-center gap-6 text-xs text-text-muted uppercase tracking-wider fade-in-up" style="animation-delay: 0.2s">
				<span class="flex items-center gap-2">
					<span class="w-3 h-3 rounded bg-neon-cyan/20"></span>
					Avg Placement
				</span>
				<span class="flex items-center gap-2">
					<span class="w-3 h-3 rounded bg-success/20"></span>
					Pick Rate Δ
				</span>
				<span class="flex items-center gap-2">
					<span class="w-3 h-3 rounded bg-neon-gold/20"></span>
					Win Rate
				</span>
				<span class="flex items-center gap-2">
					<span class="w-3 h-3 rounded bg-secondary/20"></span>
					Top 4 Rate
				</span>
			</div>
			
			<!-- Comps List -->
			<div class="space-y-2 stagger">
				{#each filteredComps() as comp, i (comp.id)}
					<div style="animation-delay: {0.25 + (i * 0.03)}s">
						<CompRow 
							{comp} 
							expanded={expandedCompId === comp.id}
							onToggle={() => toggleComp(comp.id)}
						/>
						
						{#if expandedCompId === comp.id}
							<CompDetail {comp} />
						{/if}
					</div>
				{/each}
				
				{#if filteredComps().length === 0}
					<div class="empty-state gaming-card">
						<div class="empty-state-icon">🔍</div>
						<p>{$i18n('comps.noResults')}</p>
					</div>
				{/if}
			</div>
			
			<!-- Footer -->
			<div class="gaming-card mt-8 p-4 text-center fade-in-up">
				<p class="text-text-muted text-sm flex items-center justify-center gap-2">
					<span class="text-neon-cyan">📡</span>
					{$i18n('comps.dataSource')} 
					<a href="https://metatft.com" target="_blank" rel="noopener" class="text-neon-cyan hover:text-neon-magenta transition-colors">
						MetaTFT.com
					</a>
				</p>
			</div>
		{/if}
	</div>
</div>
