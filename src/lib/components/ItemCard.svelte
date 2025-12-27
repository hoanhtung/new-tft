<script lang="ts">
	import type { ItemDisplay } from '$lib/data/types';
	
	interface Props {
		item: ItemDisplay;
		size?: 'sm' | 'md' | 'lg';
	}
	
	let { item, size = 'md' }: Props = $props();
	
	function handleImageError(event: Event) {
		const img = event.target as HTMLImageElement;
		img.src = '/placeholder-item.png';
	}
	
	const sizeClasses = {
		'sm': 'p-2 gap-2 text-xs',
		'md': 'p-3 gap-3',
		'lg': 'p-5 gap-4'
	};
	
	const iconSizes = {
		'sm': 'w-8 h-8',
		'md': 'w-10 h-10',
		'lg': 'w-12 h-12'
	};
</script>

<article class="gaming-card {sizeClasses[size]} flex items-start group h-full hover:shadow-[0_0_15px_rgba(0,245,255,0.15)]">
	<div class="relative flex-shrink-0 {iconSizes[size]} rounded border-2 overflow-hidden
		{item.isComponent ? 'border-neon-cyan shadow-[0_0_10px_rgba(0,245,255,0.3)]' : 'border-steel group-hover:border-neon-gold transition-colors'}">
		<img 
			src={item.icon}
			alt={item.name}
			class="w-full h-full object-cover"
			onerror={handleImageError}
			loading="lazy"
		/>
	</div>
	
	<div class="flex-1 min-w-0">
		<div class="flex items-center justify-between gap-2 mb-1">
			<h3 class="font-heading font-bold text-sm text-text group-hover:text-neon-cyan transition-colors truncate">
				{item.name}
			</h3>
			{#if item.isComponent}
				<span class="w-1.5 h-1.5 rounded-full bg-neon-cyan shadow-[0_0_5px_rgba(0,245,255,0.8)]"></span>
			{/if}
		</div>
		
		{#if !item.isComponent && item.components.length > 0}
			<div class="flex items-center gap-1 mb-2 opacity-80">
				{#each item.components as compId, i}
					{#if i > 0}<span class="text-[10px] text-text-muted">+</span>{/if}
					<div class="w-4 h-4 rounded-sm border border-steel overflow-hidden" title={compId}>
						<img 
							src={`https://raw.communitydragon.org/latest/game/assets/maps/particles/tft/item_icons/standard/${compId.toLowerCase().replace('tft_item_', '')}.png`}
							alt="Component"
							class="w-full h-full object-cover"
							onerror={(e) => (e.target as HTMLImageElement).style.display = 'none'}
						/>
					</div>
				{/each}
			</div>
		{/if}
		
		<p class="text-xs text-text-secondary leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all">
			{item.desc}
		</p>
	</div>
</article>
