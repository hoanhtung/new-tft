// MetaTFT API Integration for fetching real composition data

import type { Composition, CompChampion, CompLevelGuide } from './comp-types';

const METATFT_API_URL = 'https://api-hc.metatft.com/tft-comps-api/comps_data?queue=1100';

// Cache configuration
const CACHE_KEY = 'metatft_comps_data';
const CACHE_DURATION = 30 * 60 * 1000; // 30 minutes

// Type definitions for MetaTFT API response
interface MetaTFTCluster {
	Cluster: number;
	units_string: string;
	traits_string: string;
	name_string: string;
	overall: { count: number; avg: number };
	builds: MetaTFTBuild[];
	levelling?: string;
	difficulty?: number;
	diff_pick?: number;
	diff_place?: number;
}

interface MetaTFTBuild {
	cluster: string;
	count: number;
	avg: number;
	unit: string;
	buildName: string[];
	num_items: number;
	score: number;
	place_change: number;
}

interface MetaTFTResponse {
	results: {
		data: {
			cluster_id: number;
			tft_set: string;
			cluster_details: Record<string, MetaTFTCluster>;
		};
	};
}

// Calculate tier based on avg placement
function calculateTier(avgPlacement: number): 'S' | 'A' | 'B' | 'C' {
	if (avgPlacement <= 3.5) return 'S';
	if (avgPlacement <= 4.0) return 'A';
	if (avgPlacement <= 4.5) return 'B';
	return 'C';
}

// Calculate difficulty
function calculateDifficulty(difficulty?: number): 'Easy' | 'Medium' | 'Hard' {
	if (!difficulty) return 'Medium';
	if (difficulty > 0.02) return 'Hard';
	if (difficulty < -0.05) return 'Easy';
	return 'Medium';
}

// Generate comp name from units and traits
function generateCompName(cluster: MetaTFTCluster): string {
	// Use name_string which contains the key identifier
	const nameStr = cluster.name_string;
	if (nameStr) {
		// Clean up trait/unit prefix and format
		return nameStr
			.replace(/TFT\d+_/g, '')
			.replace(/_/g, ' ')
			.split(',')
			.slice(0, 2)
			.map(s => s.trim())
			.join(' ');
	}
	
	// Fallback to first two units
	const units = cluster.units_string.split(',').slice(0, 2);
	return units.map(u => u.replace(/TFT\d+_/g, '').trim()).join(' ');
}

// Parse units from string
function parseUnits(unitsString: string, builds: MetaTFTBuild[]): CompChampion[] {
	const unitNames = unitsString.split(',').map(u => u.trim());
	
	return unitNames.map(unitId => {
		const name = unitId.replace(/TFT\d+_/g, '');
		const cost = getCostForUnit(name);
		
		// Find build info for this unit
		const unitBuild = builds.find(b => b.unit === unitId);
		const items = unitBuild?.buildName || [];
		const isCarry = unitBuild ? unitBuild.score > 0.3 : false;
		
		return {
			id: unitId,
			name: name,
			cost: cost,
			starLevel: 2 as const,
			items: items.map(formatItemName),
			isCarry: isCarry
		};
	});
}

// Get champion cost (simplified - could expand with actual data)
function getCostForUnit(name: string): number {
	const costs: Record<string, number> = {
		// 1 cost
		'Poppy': 1, 'Lulu': 1, 'Powder': 1, 'Graves': 1, 'Darius': 1, 'Violet': 1, 'Teemo': 1, 'TwistedFate': 1, 'Loris': 1,
		// 2 cost
		'Zed': 2, 'Talon': 2, 'Camille': 2, 'Tristana': 2, 'Rumble': 2, 'Kennen': 2, 'KogMaw': 2, 'Kobuko': 2,
		'Blitzcrank': 2, 'Lucian': 2, 'Kaisa': 2, 'Neeko': 2,
		// 3 cost  
		'Ekko': 3, 'Annie': 3, 'Renni': 3, 'Sion': 3, 'Orianna': 3, 'Seraphine': 3, 'Fizz': 3, 'Shen': 3,
		'Thresh': 3, 'RekSai': 3, 'Kalista': 3, 'Kindred': 3, 'Lissandra': 3,
		// 4 cost
		'Renekton': 4, 'Shyvana': 4, 'Urgot': 4, 'Scar': 4, 'Ambessa': 4, 'Caitlyn': 4, 'Warwick': 4, 'Vi': 4,
		'Garen': 4, 'Lux': 4, 'Sett': 4, 'Wukong': 4, 'Draven': 4, 'Galio': 4, 'Volibear': 4, 'XinZhao': 4,
		'Fiddlesticks': 4, 'Taric': 4, 'Skarner': 4, 'Ornn': 4, 'Gangplank': 4, 'TahmKench': 4, 'Nautilus': 4,
		// 5 cost
		'Azir': 5, 'Jinx': 5, 'Jayce': 5, 'Heimerdinger': 5, 'Silco': 5, 'Swain': 5, 'Mel': 5, 'Jhin': 5,
		'Yasuo': 5, 'Yone': 5, 'Veigar': 5, 'Bard': 5, 'Ahri': 5, 'BelVeth': 5, 'BaronNashor': 5, 'Aphelios': 5,
		'Yunara': 5, 'MissFortune': 5, 'Viego': 5, 'AurelionSol': 5, 'Zoe': 5, 'Aatrox': 5, 'Sejuani': 5,
		'Tryndamere': 5, 'Briar': 5, 'Ryze': 5, 'Sylas': 5, 'Diana': 5, 'Nasus': 5
	};
	return costs[name] || 3;
}

// Format item name for display
function formatItemName(itemId: string): string {
	return itemId
		.replace('TFT_Item_', '')
		.replace('TFT16_Item_', '')
		.replace(/([A-Z])/g, ' $1')
		.trim();
}

// Parse traits from string
function parseTraits(traitsString: string): { name: string; count: number }[] {
	const traits: { name: string; count: number }[] = [];
	const traitParts = traitsString.split(',').map(t => t.trim());
	
	for (const trait of traitParts) {
		const match = trait.match(/TFT\d+_(\w+)_(\d+)/);
		if (match) {
			traits.push({
				name: match[1].replace(/([A-Z])/g, ' $1').trim(),
				count: parseInt(match[2])
			});
		}
	}
	
	return traits.slice(0, 5); // Limit to top 5 traits
}

// Calculate stats from MetaTFT data
function calculateStats(cluster: MetaTFTCluster): { avgPlacement: number; pickRate: number; winRate: number; top4Rate: number } {
	const avgPlacement = cluster.overall.avg;
	const diffPick = cluster.diff_pick || 0;
	
	// Estimate rates from avg placement
	// These are approximations based on typical TFT distributions
	const winRate = Math.max(0, (5 - avgPlacement) * 8);
	const top4Rate = Math.max(0, 100 - (avgPlacement - 1) * 15);
	
	return {
		avgPlacement: Math.round(avgPlacement * 100) / 100,
		pickRate: Math.round(diffPick * 1000) / 1000,
		winRate: Math.round(winRate * 10) / 10,
		top4Rate: Math.round(top4Rate * 10) / 10
	};
}

// Transform MetaTFT cluster to our Composition format
function transformCluster(clusterId: string, cluster: MetaTFTCluster): Composition {
	const stats = calculateStats(cluster);
	const champions = parseUnits(cluster.units_string, cluster.builds || []);
	const traits = parseTraits(cluster.traits_string);
	
	return {
		id: clusterId,
		name: generateCompName(cluster),
		tier: calculateTier(stats.avgPlacement),
		difficulty: calculateDifficulty(cluster.difficulty),
		playstyle: [cluster.levelling || 'Standard'],
		avgPlacement: stats.avgPlacement,
		pickRate: stats.pickRate,
		winRate: stats.winRate,
		top4Rate: stats.top4Rate,
		champions: champions,
		traits: traits,
		levelGuide: [], // MetaTFT API doesn't provide level-by-level guide
		positioning: [], // Would need additional data source
		tips: generateTips(cluster, champions)
	};
}

// Generate tips based on comp data
function generateTips(cluster: MetaTFTCluster, champions: CompChampion[]): string[] {
	const tips: string[] = [];
	
	// Add levelling tip
	if (cluster.levelling) {
		tips.push(`Leveling strategy: ${cluster.levelling}`);
	}
	
	// Add carry tip
	const carries = champions.filter(c => c.isCarry);
	if (carries.length > 0) {
		tips.push(`Primary carries: ${carries.map(c => c.name).join(', ')}`);
	}
	
	// Add difficulty tip
	if (cluster.difficulty !== undefined) {
		if (cluster.difficulty > 0.02) {
			tips.push('High skill cap - requires good item/unit timing');
		} else if (cluster.difficulty < -0.05) {
			tips.push('Beginner friendly - consistent performance');
		}
	}
	
	return tips;
}

// Fetch comps from MetaTFT API
export async function fetchMetaTFTComps(): Promise<Composition[]> {
	// Check cache first
	if (typeof localStorage !== 'undefined') {
		const cached = localStorage.getItem(CACHE_KEY);
		if (cached) {
			try {
				const { data, timestamp } = JSON.parse(cached);
				if (Date.now() - timestamp < CACHE_DURATION) {
					return data;
				}
			} catch {
				// Invalid cache, continue to fetch
			}
		}
	}
	
	try {
		const response = await fetch(METATFT_API_URL);
		if (!response.ok) {
			throw new Error(`API error: ${response.status}`);
		}
		
		const json: MetaTFTResponse = await response.json();
		const clusters = json.results.data.cluster_details;
		
		// Transform clusters to compositions
		const comps: Composition[] = Object.entries(clusters)
			.map(([id, cluster]) => transformCluster(id, cluster))
			.sort((a, b) => a.avgPlacement - b.avgPlacement)
			.slice(0, 30); // Top 30 comps
		
		// Cache the result
		if (typeof localStorage !== 'undefined') {
			localStorage.setItem(CACHE_KEY, JSON.stringify({
				data: comps,
				timestamp: Date.now()
			}));
		}
		
		return comps;
	} catch (error) {
		console.error('Failed to fetch MetaTFT comps:', error);
		throw error;
	}
}

// Clear cache
export function clearMetaTFTCache(): void {
	if (typeof localStorage !== 'undefined') {
		localStorage.removeItem(CACHE_KEY);
	}
}
