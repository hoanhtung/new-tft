<script lang="ts">
	import type { ChampionDisplay } from '$lib/data/types';
	
	interface Props {
		champion: ChampionDisplay;
	}
	
	let { champion }: Props = $props();
	
	function handleImageError(event: Event) {
		const img = event.target as HTMLImageElement;
		img.src = '/placeholder-champion.png';
	}
</script>

<article class="gaming-card p-3 flex flex-col gap-3 group h-full">
	<div class="flex items-center gap-3">
		<div class="relative w-14 h-14 flex-shrink-0">
			<!-- Hexagon Mask or Border -->
			<div class="absolute inset-0 rounded-lg overflow-hidden border-2 cost-{champion.cost} group-hover:scale-110 transition-transform duration-300 z-10">
				<img 
					src={champion.icon} 
					alt={champion.name}
					class="w-full h-full object-cover"
					onerror={handleImageError}
					loading="lazy"
				/>
			</div>
			<!-- Glow effect behind -->
			<div class="absolute inset-0 rounded-lg cost-{champion.cost} blur-md opacity-40 group-hover:opacity-70 transition-opacity"></div>
		</div>
		
		<div class="flex-1 min-w-0">
			<h3 class="font-heading font-bold text-lg text-text truncate group-hover:text-neon-cyan transition-colors" title={champion.name}>
				{champion.name}
			</h3>
			<div class="flex items-center gap-2 mt-0.5">
				<span class="cost cost-{champion.cost} w-5 h-5 text-xs rounded shadow-none">{champion.cost}</span>
				{#if champion.cost === 5}
					<span class="text-xs text-neon-gold font-bold">LEGENDARY</span>
				{/if}
			</div>
		</div>
	</div>
	
	<div class="flex flex-wrap gap-1.5 min-h-[1.5rem]">
		{#each champion.traits as trait}
			<span class="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-obsidian border border-steel text-text-dim group-hover:border-neon-cyan/50 group-hover:text-neon-cyan transition-colors">
				{trait}
			</span>
		{/each}
	</div>
	
	{#if champion.abilityName}
		<div class="mt-auto pt-2 border-t border-steel/30 text-xs flex justify-between items-center text-text-muted">
			<span>Ability</span>
			<span class="text-neon-cyan/80 font-medium">{champion.abilityName}</span>
		</div>
	{/if}
</article>
