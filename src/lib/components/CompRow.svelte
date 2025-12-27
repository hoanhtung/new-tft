<script lang="ts">
	import type { Composition } from '$lib/data/comp-types';
	
	interface Props {
		comp: Composition;
		expanded?: boolean;
		onToggle?: () => void;
	}
	
	let { comp, expanded = false, onToggle }: Props = $props();
	
	function getChampionIcon(championId: string): string {
		const name = championId.replace('TFT13_', '').replace('TFT16_', '').toLowerCase();
		return `https://raw.communitydragon.org/latest/game/assets/ux/tft/championsplashes/${name}_square.tft_set13.png`;
	}
	
	// Tier styling
	const tierStyles = {
		'S': 'bg-gradient-to-br from-red-500 to-red-700 shadow-[0_0_20px_rgba(255,68,68,0.4)]',
		'A': 'bg-gradient-to-br from-orange-400 to-orange-600 shadow-[0_0_20px_rgba(255,153,51,0.4)]',
		'B': 'bg-gradient-to-br from-blue-400 to-blue-600 shadow-[0_0_20px_rgba(0,170,255,0.4)]',
		'C': 'bg-slate'
	};
</script>

<button 
	class="group w-full gaming-card p-4 cursor-pointer transition-all duration-300 fade-in-up
		{expanded ? 'border-neon-cyan glow-cyan' : ''}"
	onclick={onToggle}
>
	<div class="flex items-center gap-4 flex-wrap lg:flex-nowrap">
		<!-- Tier Badge -->
		<div class="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center font-heading font-black text-xl text-white {tierStyles[comp.tier]}">
			{comp.tier}
		</div>
		
		<!-- Comp Info -->
		<div class="flex-1 min-w-0">
			<div class="flex items-center gap-3 flex-wrap">
				<h3 class="font-heading font-bold text-base text-text tracking-wide uppercase m-0" style="-webkit-text-fill-color: var(--color-text);">
					{comp.name}
				</h3>
				<div class="flex gap-1.5">
					{#each comp.playstyle as tag}
						<span class="px-2 py-0.5 text-xs font-semibold bg-slate/60 text-text-dim rounded-full border border-steel">
							{tag}
						</span>
					{/each}
					<span class="px-2 py-0.5 text-xs font-bold rounded-full
						{comp.difficulty === 'Easy' ? 'bg-success/20 text-success border border-success/30' : 
						 comp.difficulty === 'Hard' ? 'bg-danger/20 text-danger border border-danger/30' : 
						 'bg-warning/20 text-warning border border-warning/30'}">
						{comp.difficulty}
					</span>
				</div>
			</div>
			
			<!-- Traits Preview -->
			<div class="flex gap-1.5 mt-2 flex-wrap">
				{#each comp.traits.slice(0, 4) as trait}
					<span class="inline-flex items-center gap-1 px-2 py-0.5 bg-obsidian border border-steel rounded text-xs">
						<span class="text-neon-cyan font-bold">{trait.count}</span>
						<span class="text-text-dim">{trait.name}</span>
					</span>
				{/each}
			</div>
		</div>
		
		<!-- Champions Preview -->
		<div class="hidden md:flex items-center gap-1 flex-shrink-0">
			{#each comp.champions.slice(0, 8) as champion}
				<div class="relative w-10 h-10 rounded-md overflow-hidden border-2 transition-transform duration-200 hover:scale-110 hover:z-10
					cost-{champion.cost} {champion.isCarry ? 'ring-2 ring-neon-gold ring-offset-1 ring-offset-abyss' : ''}">
					<img 
						src={getChampionIcon(champion.id)}
						alt={champion.name}
						class="w-full h-full object-cover"
						loading="lazy"
						onerror={(e) => (e.target as HTMLImageElement).src = 'https://raw.communitydragon.org/latest/game/assets/ux/tft/championsplashes/tft9_chogath_square.tft_set9_stage2.png'}
					/>
					{#if champion.starLevel >= 2}
						<div class="absolute bottom-0 left-0 right-0 flex justify-center bg-black/70 py-px">
							<span class="text-[8px] text-yellow-400">{'★'.repeat(champion.starLevel)}</span>
						</div>
					{/if}
					{#if champion.items.length > 0}
						<div class="absolute top-0.5 right-0.5 flex gap-px">
							{#each champion.items.slice(0, 3) as _}
								<span class="w-1.5 h-1.5 rounded-full bg-neon-gold"></span>
							{/each}
						</div>
					{/if}
				</div>
			{/each}
		</div>
		
		<!-- Stats -->
		<div class="flex items-center gap-6 flex-shrink-0 ml-auto">
			<div class="text-center">
				<div class="font-heading font-bold text-lg text-text">{comp.avgPlacement.toFixed(2)}</div>
				<div class="text-xs text-text-muted uppercase tracking-wide">Avg</div>
			</div>
			<div class="text-center hidden sm:block">
				<div class="font-heading font-bold text-lg {comp.pickRate > 0.05 ? 'text-success' : comp.pickRate < 0 ? 'text-danger' : 'text-text'}">
					{comp.pickRate >= 0 ? '+' : ''}{(comp.pickRate * 100).toFixed(1)}%
				</div>
				<div class="text-xs text-text-muted uppercase tracking-wide">Pick</div>
			</div>
			<div class="text-center hidden sm:block">
				<div class="font-heading font-bold text-lg {comp.winRate > 20 ? 'text-success' : 'text-text'}">{comp.winRate.toFixed(1)}%</div>
				<div class="text-xs text-text-muted uppercase tracking-wide">Win</div>
			</div>
			<div class="text-center">
				<div class="font-heading font-bold text-lg {comp.top4Rate > 70 ? 'text-neon-cyan' : 'text-text'}">{comp.top4Rate.toFixed(1)}%</div>
				<div class="text-xs text-text-muted uppercase tracking-wide">Top4</div>
			</div>
		</div>
		
		<!-- Expand Arrow -->
		<div class="flex-shrink-0 text-text-muted group-hover:text-neon-cyan transition-colors duration-300">
			<svg 
				width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
				class="transition-transform duration-300 {expanded ? 'rotate-180' : ''}"
			>
				<path d="M6 9l6 6 6-6"/>
			</svg>
		</div>
	</div>
</button>
