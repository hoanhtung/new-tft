<script lang="ts">
	import type { Composition } from '$lib/data/comp-types';
	import BoardGrid from './BoardGrid.svelte';
	
	interface Props {
		comp: Composition;
	}
	
	let { comp }: Props = $props();
	
	function getChampionIcon(championId: string): string {
		const name = championId.replace('TFT13_', '').replace('TFT16_', '').toLowerCase();
		return `https://raw.communitydragon.org/latest/game/assets/ux/tft/championsplashes/${name}_square.tft_set13.png`;
	}
	
	let activeTab = $state<'guide' | 'items' | 'tips'>('guide');
</script>

<div class="gaming-card border-t-0 rounded-t-none mt-[-4px] mb-4 fade-in-up" style="animation-delay: 0.1s">
	<!-- Tabs -->
	<div class="flex border-b border-steel bg-abyss/50">
		{#each [
			{ id: 'guide', label: '📊 Leveling', icon: '' },
			{ id: 'items', label: '⚔️ Items & Board', icon: '' },
			{ id: 'tips', label: '💡 Tips', icon: '' }
		] as tab}
			<button
				class="flex-1 px-6 py-3 font-body font-semibold text-sm uppercase tracking-wide transition-all duration-300 border-b-2
					{activeTab === tab.id 
						? 'text-neon-cyan border-neon-cyan bg-neon-cyan/5' 
						: 'text-text-dim border-transparent hover:text-text hover:bg-slate/20'}"
				onclick={() => activeTab = tab.id as any}
			>
				{tab.label}
			</button>
		{/each}
	</div>
	
	<div class="p-6">
		{#if activeTab === 'guide'}
			<!-- Leveling Guide -->
			<div>
				<h3 class="font-heading text-lg mb-4" style="-webkit-text-fill-color: var(--color-text);">Level Progression</h3>
				
				{#if comp.levelGuide.length > 0}
					<div class="flex gap-4 overflow-x-auto pb-4 stagger">
						{#each comp.levelGuide as stage}
							<div class="gaming-card flex-shrink-0 min-w-[200px] p-4 fade-in-up">
								<div class="flex items-center justify-between mb-3">
									<span class="px-3 py-1 bg-neon-cyan/20 text-neon-cyan font-heading font-bold rounded">
										Lvl {stage.level}
									</span>
									<span class="text-xs text-text-muted font-mono">{stage.stage}</span>
								</div>
								{#if stage.winRate}
									<div class="text-success font-bold mb-3">{stage.winRate}% WR</div>
								{/if}
								<div class="flex flex-wrap gap-1">
									{#each stage.champions as champ}
										<span class="px-2 py-1 bg-slate text-text-dim text-xs rounded">{champ}</span>
									{/each}
								</div>
							</div>
						{/each}
					</div>
				{:else}
					<p class="text-text-muted">Level guide not available for this composition.</p>
				{/if}
			</div>
			
		{:else if activeTab === 'items'}
			<div class="grid md:grid-cols-2 gap-8">
				<!-- Carry Items -->
				<div>
					<h3 class="font-heading text-lg mb-4" style="-webkit-text-fill-color: var(--color-text);">Carry Items</h3>
					<div class="space-y-4 stagger">
						{#each comp.champions.filter(c => c.isCarry) as carry}
							<div class="gaming-card p-4 fade-in-up">
								<div class="flex items-center gap-3 mb-3">
									<div class="w-12 h-12 rounded-lg overflow-hidden border-2 cost-{carry.cost}">
										<img 
											src={getChampionIcon(carry.id)} 
											alt={carry.name}
											class="w-full h-full object-cover"
										/>
									</div>
									<div>
										<div class="font-heading font-bold text-text" style="-webkit-text-fill-color: var(--color-text);">{carry.name}</div>
										<div class="text-neon-gold text-sm">{'★'.repeat(carry.starLevel)}</div>
									</div>
								</div>
								<div class="flex flex-wrap gap-2">
									{#each carry.items as item}
										<span class="px-3 py-1.5 bg-neon-gold/10 border border-neon-gold/30 text-neon-gold text-sm rounded font-medium">
											{item}
										</span>
									{/each}
								</div>
							</div>
						{/each}
					</div>
				</div>
				
				<!-- Board Positioning -->
				<div>
					<h3 class="font-heading text-lg mb-4" style="-webkit-text-fill-color: var(--color-text);">Board Position</h3>
					{#if comp.positioning.length > 0}
						<BoardGrid positioning={comp.positioning} champions={comp.champions} />
					{:else}
						<div class="gaming-card p-8 text-center text-text-muted">
							<div class="text-4xl mb-2">🎯</div>
							<p>Positioning data not available</p>
						</div>
					{/if}
				</div>
			</div>
			
		{:else if activeTab === 'tips'}
			<div>
				<h3 class="font-heading text-lg mb-4" style="-webkit-text-fill-color: var(--color-text);">Pro Tips</h3>
				{#if comp.tips && comp.tips.length > 0}
					<ul class="space-y-3 stagger">
						{#each comp.tips as tip}
							<li class="flex items-start gap-3 p-4 gaming-card fade-in-up">
								<span class="text-neon-cyan text-xl">💡</span>
								<span class="text-text-dim leading-relaxed">{tip}</span>
							</li>
						{/each}
					</ul>
				{:else}
					<p class="text-text-muted">No tips available for this composition.</p>
				{/if}
			</div>
		{/if}
	</div>
</div>
