// Community Dragon API Client for TFT Data

import type { TFTData, TFTChampion, TFTItem, TFTTrait, ChampionDisplay, ItemDisplay, TraitDisplay } from './types';
import type { Locale } from '$lib/i18n';

const CDRAGON_BASE = 'https://raw.communitydragon.org/latest';
const ASSET_BASE = `${CDRAGON_BASE}/game`;

// Map locale to Community Dragon language codes
function getLanguageCode(locale: Locale): string {
	return locale === 'vi' ? 'vi_vn' : 'en_us';
}

function getTFTDataUrl(locale: Locale): string {
	return `${CDRAGON_BASE}/cdragon/tft/${getLanguageCode(locale)}.json`;
}

// Cache key for localStorage - includes locale
function getCacheKey(locale: Locale): string {
	return `tft_data_cache_${locale}`;
}

const CACHE_DURATION = 1000 * 60 * 60; // 1 hour

interface CacheEntry {
	data: TFTData;
	timestamp: number;
}

// Get cached data if valid
function getCachedData(locale: Locale): TFTData | null {
	if (typeof window === 'undefined') return null;
	
	try {
		const cached = localStorage.getItem(getCacheKey(locale));
		if (!cached) return null;
		
		const entry: CacheEntry = JSON.parse(cached);
		const isValid = Date.now() - entry.timestamp < CACHE_DURATION;
		
		return isValid ? entry.data : null;
	} catch {
		return null;
	}
}

// Cache data to localStorage
function setCachedData(data: TFTData, locale: Locale): void {
	if (typeof window === 'undefined') return;
	
	try {
		const entry: CacheEntry = {
			data,
			timestamp: Date.now()
		};
		localStorage.setItem(getCacheKey(locale), JSON.stringify(entry));
	} catch {
		// Storage quota exceeded, clear old caches
		localStorage.removeItem(getCacheKey('en'));
		localStorage.removeItem(getCacheKey('vi'));
	}
}

// Get current locale from localStorage
function getCurrentLocale(): Locale {
	if (typeof window === 'undefined') return 'en';
	const saved = localStorage.getItem('tft-locale');
	return (saved === 'vi' || saved === 'en') ? saved : 'en';
}

// Fetch TFT data from Community Dragon
export async function fetchTFTData(locale?: Locale): Promise<TFTData> {
	const currentLocale = locale ?? getCurrentLocale();
	
	// Check cache first
	const cached = getCachedData(currentLocale);
	if (cached) {
		return cached;
	}
	
	const response = await fetch(getTFTDataUrl(currentLocale));
	if (!response.ok) {
		throw new Error(`Failed to fetch TFT data: ${response.statusText}`);
	}
	
	const data: TFTData = await response.json();
	
	// Cache the data
	setCachedData(data, currentLocale);
	
	return data;
}

// Clear cache for language switching
export function clearTFTDataCache(locale?: Locale): void {
	if (typeof window === 'undefined') return;
	
	if (locale) {
		localStorage.removeItem(getCacheKey(locale));
	} else {
		localStorage.removeItem(getCacheKey('en'));
		localStorage.removeItem(getCacheKey('vi'));
	}
}

// Get the current/latest set data
export function getCurrentSet(data: TFTData): typeof data.setData[0] | null {
	if (!data.setData || data.setData.length === 0) return null;
	
	// Get the highest set number (current set)
	return data.setData.reduce((latest, set) => 
		set.number > (latest?.number ?? 0) ? set : latest
	, data.setData[0]);
}

// Convert Community Dragon icon path to full URL
export function getAssetUrl(iconPath: string): string {
	if (!iconPath) return '';
	
	// Convert path like "ASSETS/UX/..." to lowercase URL
	const cleanPath = iconPath
		.toLowerCase()
		.replace('.tex', '.png')
		.replace('.dds', '.png');
	
	return `${ASSET_BASE}/${cleanPath}`;
}

// Transform raw champion to display format
export function toChampionDisplay(champion: TFTChampion): ChampionDisplay {
	return {
		id: champion.apiName,
		name: champion.name,
		cost: champion.cost,
		traits: champion.traits,
		abilityName: champion.ability?.name ?? '',
		abilityDesc: cleanDescription(champion.ability?.desc ?? ''),
		icon: getAssetUrl(champion.squareIcon || champion.icon),
		stats: champion.stats
	};
}

// Transform raw item to display format
export function toItemDisplay(item: TFTItem): ItemDisplay {
	return {
		id: item.apiName,
		name: item.name,
		desc: cleanDescription(item.desc),
		icon: getAssetUrl(item.icon),
		isComponent: !item.composition || item.composition.length === 0,
		components: item.composition || []
	};
}

// Transform raw trait to display format
export function toTraitDisplay(trait: TFTTrait): TraitDisplay {
	const styleMap: Record<number, 'bronze' | 'silver' | 'gold' | 'chromatic'> = {
		1: 'bronze',
		2: 'silver', 
		3: 'gold',
		4: 'chromatic'
	};
	
	return {
		id: trait.apiName,
		name: trait.name,
		desc: cleanDescription(trait.desc),
		icon: getAssetUrl(trait.icon),
		breakpoints: trait.effects.map(effect => ({
			units: effect.minUnits,
			style: styleMap[effect.style] || 'bronze'
		}))
	};
}

// Clean description by removing TFT markup tags
function cleanDescription(desc: string): string {
	if (!desc) return '';
	
	return desc
		// Remove TFT-specific tags like @Variable@, <br>, etc.
		.replace(/<[^>]*>/g, ' ')
		.replace(/@[^@]*@/g, '')
		.replace(/\s+/g, ' ')
		.trim();
}

// Get all champions from current set
export async function getChampions(locale?: Locale): Promise<ChampionDisplay[]> {
	const data = await fetchTFTData(locale);
	const currentSet = getCurrentSet(data);
	
	if (!currentSet) return [];
	
	return currentSet.champions
		.filter(c => c.name && c.cost > 0)
		.map(toChampionDisplay)
		.sort((a, b) => a.cost - b.cost || a.name.localeCompare(b.name));
}

// Get all items
export async function getItems(locale?: Locale): Promise<ItemDisplay[]> {
	const data = await fetchTFTData(locale);
	
	return data.items
		.filter(item => 
			item.name && 
			!item.apiName.includes('Augment') &&
			!item.apiName.includes('Radiant')
		)
		.map(toItemDisplay);
}

// Get all traits from current set
export async function getTraits(locale?: Locale): Promise<TraitDisplay[]> {
	const data = await fetchTFTData(locale);
	const currentSet = getCurrentSet(data);
	
	if (!currentSet) return [];
	
	return currentSet.traits
		.filter(t => t.name)
		.map(toTraitDisplay)
		.sort((a, b) => a.name.localeCompare(b.name));
}
