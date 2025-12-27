<script lang="ts">
	import type { CompPosition, CompChampion } from '$lib/data/comp-types';
	
	interface Props {
		positioning: CompPosition[];
		champions: CompChampion[];
	}
	
	let { positioning, champions }: Props = $props();
	
	// Create 4x7 grid
	const rows = 4;
	const cols = 7;
	
	function getChampionAt(row: number, col: number): CompChampion | null {
		const pos = positioning.find(p => p.row === row && p.col === col);
		if (!pos) return null;
		return champions.find(c => c.id === pos.championId) || null;
	}
	
	function getChampionIcon(championId: string): string {
		const name = championId.replace('TFT13_', '').toLowerCase();
		return `https://raw.communitydragon.org/latest/game/assets/ux/tft/championsplashes/${name}_square.tft_set13.png`;
	}
</script>

<div class="relative bg-obsidian/50 p-6 rounded-xl border border-steel/30">
	<div class="flex flex-col gap-3 relative z-10">
		{#each Array(rows) as _, rowIndex}
			<div class="flex gap-4 {rowIndex % 2 === 1 ? 'ml-8' : ''}">
				{#each Array(cols) as _, colIndex}
					{@const champion = getChampionAt(rowIndex, colIndex)}
					<div class="relative w-12 h-14">
						<!-- Hexagon shape -->
						<div class="absolute inset-0 bg-slate/40 clip-path-hex transition-colors hover:bg-slate/60
							{champion ? 'bg-slate/80' : ''}">
						</div>
						
						{#if champion}
							<div class="absolute inset-0.5 clip-path-hex overflow-hidden z-10 flex flex-col items-center justify-center p-1 cursor-pointer group">
								<div class="w-8 h-8 rounded border-2 cost-{champion.cost} overflow-hidden shadow-sm shadow-black mt-2">
									<img 
										src={getChampionIcon(champion.id)} 
										alt={champion.name}
										class="w-full h-full object-cover"
									/>
								</div>
								<div class="hidden absolute -bottom-6 bg-black/90 text-[10px] px-2 py-0.5 rounded text-white whitespace-nowrap z-20 group-hover:block transition-opacity">
									{champion.name}
								</div>
							</div>
							
							<!-- Star Level -->
							{#if champion.starLevel >= 3}
								<div class="absolute -top-1 left-1/2 -translate-x-1/2 z-20 text-[10px] text-neon-gold drop-shadow-md">
									★★★
								</div>
							{:else if champion.starLevel === 2}
								<div class="absolute -top-1 left-1/2 -translate-x-1/2 z-20 text-[10px] text-zinc-300 drop-shadow-md">
									★★
								</div>
							{/if}
						{/if}
					</div>
				{/each}
			</div>
		{/each}
	</div>
	
	<!-- Board Labels -->
	<div class="absolute left-2 top-0 bottom-0 flex flex-col justify-between py-12 text-[10px] sm:text-xs font-mono text-text-muted opacity-50 select-none">
		<span class="vertical-text">FRONT</span>
		<span class="vertical-text">BACK</span>
	</div>
</div>

<style>
	.clip-path-hex {
		clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
	}
	
	.vertical-text {
		writing-mode: vertical-rl;
		transform: rotate(180deg);
	}
</style>
