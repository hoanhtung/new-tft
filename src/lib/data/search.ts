import Fuse from 'fuse.js';
import type { ChampionDisplay, ItemDisplay, TraitDisplay } from './types';

export type SearchableEntity = ChampionDisplay | ItemDisplay | TraitDisplay;

export interface SearchResult<T> {
	item: T;
	score: number;
	type: 'champion' | 'item' | 'trait';
}

// Create a combined search index for all entities
export function createSearchIndex<T extends SearchableEntity>(
	items: T[],
	keys: string[]
): Fuse<T> {
	return new Fuse(items, {
		keys,
		threshold: 0.3,
		includeScore: true,
		ignoreLocation: true
	});
}

// Champion search
export function searchChampions(
	champions: ChampionDisplay[],
	query: string
): ChampionDisplay[] {
	if (!query.trim()) return champions;
	
	const fuse = createSearchIndex(champions, ['name', 'traits', 'abilityName']);
	return fuse.search(query).map(result => result.item);
}

// Item search
export function searchItems(
	items: ItemDisplay[],
	query: string
): ItemDisplay[] {
	if (!query.trim()) return items;
	
	const fuse = createSearchIndex(items, ['name', 'desc']);
	return fuse.search(query).map(result => result.item);
}

// Trait search
export function searchTraits(
	traits: TraitDisplay[],
	query: string
): TraitDisplay[] {
	if (!query.trim()) return traits;
	
	const fuse = createSearchIndex(traits, ['name', 'desc']);
	return fuse.search(query).map(result => result.item);
}

// Global search across all entities
export function globalSearch(
	champions: ChampionDisplay[],
	items: ItemDisplay[],
	traits: TraitDisplay[],
	query: string
): {
	champions: ChampionDisplay[];
	items: ItemDisplay[];
	traits: TraitDisplay[];
} {
	if (!query.trim()) {
		return { champions: [], items: [], traits: [] };
	}
	
	return {
		champions: searchChampions(champions, query).slice(0, 5),
		items: searchItems(items, query).slice(0, 5),
		traits: searchTraits(traits, query).slice(0, 5)
	};
}
