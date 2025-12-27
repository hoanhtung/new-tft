<script lang="ts">
	import type { TraitDisplay } from '$lib/data/types';
	
	interface Props {
		trait: TraitDisplay;
	}
	
	let { trait }: Props = $props();
	
	function handleImageError(event: Event) {
		const img = event.target as HTMLImageElement;
		img.style.display = 'none';
	}
	
	function getBreakpointStyle(style: string): string {
		const colors = {
			'bronze': 'bg-orange-800 text-orange-100 border-orange-700',
			'silver': 'bg-slate-400 text-slate-900 border-slate-300',
			'gold': 'bg-yellow-500 text-yellow-900 border-yellow-400',
			'chromatic': 'bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 text-white border-transparent shadow-lg'
		};
		return colors[style as keyof typeof colors] || 'bg-slate-700 text-slate-200 border-slate-600';
	}
</script>

<article class="gaming-card p-4 flex flex-col gap-3 h-full group">
	<div class="flex items-center gap-3 pb-3 border-b border-steel/50">
		<div class="w-10 h-10 rounded-lg bg-obsidian border border-steel p-1 flex-shrink-0 group-hover:border-neon-cyan transition-colors">
			<img 
				src={trait.icon}
				alt={trait.name}
				class="w-full h-full object-contain filter drop-shadow-lg"
				onerror={handleImageError}
				loading="lazy"
			/>
		</div>
		<h3 class="font-heading font-bold text-lg text-text group-hover:text-neon-cyan transition-colors">{trait.name}</h3>
	</div>
	
	<div class="flex flex-wrap gap-2">
		{#each trait.breakpoints as bp}
			<div class="flex flex-col items-center">
				<span class="inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-bold border {getBreakpointStyle(bp.style)} mb-1">
					{bp.units}
				</span>
				<!-- Optional: Add min/max bar indicator if data allows -->
			</div>
		{/each}
	</div>
	
	<p class="text-sm text-text-secondary leading-relaxed font-body">
		{trait.desc}
	</p>
</article>
