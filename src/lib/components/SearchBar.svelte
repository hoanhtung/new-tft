<script lang="ts">
	interface Props {
		value?: string;
		placeholder?: string;
		onInput?: (value: string) => void;
	}
	
	let { 
		value = $bindable(''), 
		placeholder = 'Search champions, items, traits...', 
		onInput 
	}: Props = $props();
	
	function handleInput(event: Event) {
		const target = event.target as HTMLInputElement;
		value = target.value;
		onInput?.(value);
	}
	
	function handleClear() {
		value = '';
		onInput?.('');
	}
</script>

<div class="search-container">
	<svg class="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
		<circle cx="11" cy="11" r="8"/>
		<path d="m21 21-4.35-4.35"/>
	</svg>
	<input 
		type="text"
		class="input search-input"
		{placeholder}
		{value}
		oninput={handleInput}
	/>
	{#if value}
		<button class="search-clear" onclick={handleClear} aria-label="Clear search">
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
				<path d="M18 6 6 18M6 6l12 12"/>
			</svg>
		</button>
	{/if}
</div>

<style>
	.search-container {
		position: relative;
		width: 100%;
		max-width: 500px;
	}
	
	.search-icon {
		position: absolute;
		left: var(--space-md);
		top: 50%;
		transform: translateY(-50%);
		color: var(--text-muted);
		pointer-events: none;
	}
	
	.search-input {
		padding-left: 2.75rem;
		padding-right: 2.5rem;
	}
	
	.search-clear {
		position: absolute;
		right: var(--space-sm);
		top: 50%;
		transform: translateY(-50%);
		background: none;
		border: none;
		padding: var(--space-xs);
		color: var(--text-muted);
		cursor: pointer;
		border-radius: var(--radius-sm);
		display: flex;
		align-items: center;
		justify-content: center;
		transition: color var(--transition-fast);
	}
	
	.search-clear:hover {
		color: var(--text-primary);
	}
</style>
