<script lang="ts">
	import { page } from '$app/stores';
	import { locale, i18n, toggleLocale } from '$lib/i18n';
</script>

<nav class="fixed top-0 left-0 right-0 z-50 border-b border-steel bg-abyss/90 backdrop-blur-xl">
	<div class="container">
		<div class="flex items-center justify-between h-16">
			<!-- Brand -->
			<a href="/" class="group flex items-center gap-3">
				<div class="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-magenta flex items-center justify-center font-heading font-black text-void text-lg">
					T
				</div>
				<span class="font-heading font-bold text-xl tracking-wider text-text group-hover:text-neon-cyan transition-colors">
					TFT<span class="text-neon-cyan">META</span>
				</span>
			</a>
			
			<!-- Navigation Links -->
			<div class="flex items-center gap-1">
				{#each [
					{ href: '/', label: $i18n('nav.home') },
					{ href: '/champions', label: $i18n('nav.champions') },
					{ href: '/items', label: $i18n('nav.items') },
					{ href: '/traits', label: $i18n('nav.traits') },
					{ href: '/comps', label: $i18n('nav.comps') }
				] as link}
					<a 
						href={link.href}
						class="relative px-4 py-2 font-body font-semibold text-sm tracking-wide uppercase transition-all duration-300
							{$page.url.pathname === link.href 
								? 'text-neon-cyan' 
								: 'text-text-dim hover:text-text'}"
					>
						{link.label}
						{#if $page.url.pathname === link.href}
							<span class="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-transparent via-neon-cyan to-transparent"></span>
						{/if}
					</a>
				{/each}
				
				<!-- Locale Switcher -->
				<button 
					class="ml-4 px-3 py-1.5 rounded-full border border-steel bg-obsidian hover:border-neon-cyan hover:bg-slate/30 transition-all flex items-center gap-2 text-sm font-bold"
					onclick={toggleLocale}
					title={$locale === 'en' ? 'Switch to Vietnamese' : 'Chuyển sang Tiếng Anh'}
				>
					{#if $locale === 'en'}
						<span class="text-base">🇻🇳</span>
						<span class="hidden sm:inline text-text-dim">VI</span>
					{:else}
						<span class="text-base">🇺🇸</span>
						<span class="hidden sm:inline text-text-dim">EN</span>
					{/if}
				</button>
			</div>
		</div>
	</div>
</nav>

<!-- Spacer for fixed nav -->
<div class="h-16"></div>

<style>
	nav {
		box-shadow: 
			0 4px 30px rgba(0, 0, 0, 0.4),
			0 1px 0 rgba(0, 245, 255, 0.05);
	}
	
	nav::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(0, 245, 255, 0.3), transparent);
	}
</style>
