// Curated Team Compositions for TFT Set 13
// These are manually maintained based on community meta analysis

import type { Composition } from './comp-types';

export const CURATED_COMPS: Composition[] = [
	{
		id: 'renekton-shurima',
		name: 'Renekton Shurima',
		tier: 'S',
		difficulty: 'Medium',
		playstyle: ['Fast 9', 'Khó'],
		avgPlacement: 3.12,
		pickRate: 0.05,
		winRate: 23.4,
		top4Rate: 77.0,
		champions: [
			{ id: 'TFT13_Renekton', name: 'Renekton', cost: 4, starLevel: 2, items: ['Bloodthirster', 'Titans Resolve', 'Edge of Night'], isCarry: true },
			{ id: 'TFT13_Azir', name: 'Azir', cost: 5, starLevel: 2, items: ['Jeweled Gauntlet', 'Rabadons Deathcap'], isCarry: true },
			{ id: 'TFT13_Annie', name: 'Annie', cost: 3, starLevel: 2, items: [], isCarry: false },
			{ id: 'TFT13_Tibbers', name: 'Tibbers', cost: 3, starLevel: 2, items: [], isCarry: false },
			{ id: 'TFT13_Shyvana', name: 'Shyvana', cost: 4, starLevel: 2, items: [], isCarry: false },
			{ id: 'TFT13_Seraphine', name: 'Seraphine', cost: 4, starLevel: 2, items: [], isCarry: false },
			{ id: 'TFT13_Swain', name: 'Swain', cost: 5, starLevel: 2, items: [], isCarry: false },
			{ id: 'TFT13_Neeko', name: 'Neeko', cost: 3, starLevel: 2, items: [], isCarry: false },
			{ id: 'TFT13_Vi', name: 'Vi', cost: 5, starLevel: 2, items: [], isCarry: false }
		],
		traits: [
			{ name: 'Shurima', count: 4 },
			{ name: 'Bruiser', count: 2 },
			{ name: 'Sorcerer', count: 2 }
		],
		levelGuide: [
			{ level: 4, stage: '2-1', champions: ['Lulu', 'Rumble', 'Poppy', 'Teemo'], winRate: 46.5 },
			{ level: 5, stage: '2-5', champions: ['Lulu', 'Rumble', 'Poppy', 'Teemo', 'Tristana'], winRate: 49.1 },
			{ level: 6, stage: '3-2', champions: ['Lulu', 'Rumble', 'Poppy', 'Teemo', 'Tristana', 'Kennen'], winRate: 60.4 },
			{ level: 7, stage: '4-1', champions: ['Lulu', 'Rumble', 'Neeko', 'Poppy', 'Teemo', 'Tristana', 'Kennen'], winRate: 48.8 }
		],
		positioning: [
			{ row: 0, col: 0, championId: 'TFT13_Shyvana' },
			{ row: 0, col: 1, championId: 'TFT13_Renekton' },
			{ row: 0, col: 5, championId: 'TFT13_Vi' },
			{ row: 1, col: 3, championId: 'TFT13_Annie' },
			{ row: 2, col: 2, championId: 'TFT13_Seraphine' },
			{ row: 2, col: 4, championId: 'TFT13_Neeko' },
			{ row: 3, col: 1, championId: 'TFT13_Azir' },
			{ row: 3, col: 5, championId: 'TFT13_Swain' }
		],
		tips: [
			'Fast 9 and roll for Azir + Renekton',
			'Prioritize Renekton items early',
			'Annie provides frontline with Tibbers'
		]
	},
	{
		id: 'ekko-ambusher',
		name: 'Ekko Ambusher',
		tier: 'S',
		difficulty: 'Hard',
		playstyle: ['Reroll', 'lvl 7'],
		avgPlacement: 3.25,
		pickRate: 0.08,
		winRate: 21.2,
		top4Rate: 74.5,
		champions: [
			{ id: 'TFT13_Ekko', name: 'Ekko', cost: 3, starLevel: 3, items: ['Infinity Edge', 'Last Whisper', 'Edge of Night'], isCarry: true },
			{ id: 'TFT13_Vi', name: 'Vi', cost: 5, starLevel: 2, items: ['Warmogs', 'Dragons Claw'], isCarry: false },
			{ id: 'TFT13_Zed', name: 'Zed', cost: 2, starLevel: 2, items: [], isCarry: false },
			{ id: 'TFT13_Talon', name: 'Talon', cost: 2, starLevel: 2, items: [], isCarry: false },
			{ id: 'TFT13_Ambessa', name: 'Ambessa', cost: 4, starLevel: 2, items: [], isCarry: false },
			{ id: 'TFT13_Renni', name: 'Renni', cost: 3, starLevel: 2, items: [], isCarry: false },
			{ id: 'TFT13_Silco', name: 'Silco', cost: 5, starLevel: 2, items: [], isCarry: false }
		],
		traits: [
			{ name: 'Ambusher', count: 4 },
			{ name: 'Scrap', count: 2 },
			{ name: 'Bruiser', count: 2 }
		],
		levelGuide: [
			{ level: 5, stage: '2-5', champions: ['Zed', 'Talon', 'Ekko', 'Renni', 'Darius'], winRate: 52.3 },
			{ level: 6, stage: '3-2', champions: ['Zed', 'Talon', 'Ekko', 'Renni', 'Darius', 'Ambessa'], winRate: 55.1 },
			{ level: 7, stage: '3-5', champions: ['Zed', 'Talon', 'Ekko', 'Renni', 'Vi', 'Ambessa', 'Camille'], winRate: 48.2 }
		],
		positioning: [
			{ row: 0, col: 0, championId: 'TFT13_Vi' },
			{ row: 0, col: 6, championId: 'TFT13_Ambessa' },
			{ row: 1, col: 3, championId: 'TFT13_Renni' },
			{ row: 2, col: 0, championId: 'TFT13_Zed' },
			{ row: 2, col: 6, championId: 'TFT13_Talon' },
			{ row: 3, col: 3, championId: 'TFT13_Ekko' },
			{ row: 3, col: 5, championId: 'TFT13_Silco' }
		],
		tips: [
			'Slow roll at level 7 for 3-star Ekko',
			'Position Ekko in backline to jump carries',
			'Vi and Ambessa as frontline tanks'
		]
	},
	{
		id: 'jinx-rebels',
		name: 'Jinx Rebels',
		tier: 'A',
		difficulty: 'Easy',
		playstyle: ['Standard', 'lvl 8'],
		avgPlacement: 3.45,
		pickRate: 0.12,
		winRate: 18.5,
		top4Rate: 71.2,
		champions: [
			{ id: 'TFT13_Jinx', name: 'Jinx', cost: 5, starLevel: 2, items: ['Infinity Edge', 'Giant Slayer', 'Last Whisper'], isCarry: true },
			{ id: 'TFT13_Vi', name: 'Vi', cost: 5, starLevel: 2, items: ['Warmogs', 'Bramble Vest'], isCarry: false },
			{ id: 'TFT13_Urgot', name: 'Urgot', cost: 4, starLevel: 2, items: [], isCarry: false },
			{ id: 'TFT13_Scar', name: 'Scar', cost: 4, starLevel: 2, items: [], isCarry: false },
			{ id: 'TFT13_Sevika', name: 'Sevika', cost: 3, starLevel: 2, items: [], isCarry: false },
			{ id: 'TFT13_Powder', name: 'Powder', cost: 1, starLevel: 2, items: [], isCarry: false },
			{ id: 'TFT13_Tristana', name: 'Tristana', cost: 2, starLevel: 2, items: [], isCarry: false }
		],
		traits: [
			{ name: 'Rebel', count: 5 },
			{ name: 'Sniper', count: 2 },
			{ name: 'Bruiser', count: 2 }
		],
		levelGuide: [
			{ level: 4, stage: '2-1', champions: ['Powder', 'Tristana', 'Darius', 'Sevika'], winRate: 44.2 },
			{ level: 6, stage: '3-2', champions: ['Powder', 'Tristana', 'Sevika', 'Urgot', 'Scar', 'Vi'], winRate: 51.3 },
			{ level: 8, stage: '4-2', champions: ['Jinx', 'Vi', 'Urgot', 'Scar', 'Sevika', 'Powder', 'Tristana', 'Silco'], winRate: 55.8 }
		],
		positioning: [
			{ row: 0, col: 1, championId: 'TFT13_Vi' },
			{ row: 0, col: 2, championId: 'TFT13_Scar' },
			{ row: 0, col: 4, championId: 'TFT13_Urgot' },
			{ row: 1, col: 3, championId: 'TFT13_Sevika' },
			{ row: 3, col: 0, championId: 'TFT13_Tristana' },
			{ row: 3, col: 3, championId: 'TFT13_Jinx' },
			{ row: 3, col: 6, championId: 'TFT13_Powder' }
		],
		tips: [
			'Standard leveling, hit 8 at 4-2',
			'Jinx is primary carry - prioritize her items',
			'Vi provides Rebel synergy and frontline'
		]
	},
	{
		id: 'jayce-enforcers',
		name: 'Jayce Enforcers',
		tier: 'A',
		difficulty: 'Medium',
		playstyle: ['Fast 8', 'Flex'],
		avgPlacement: 3.58,
		pickRate: 0.06,
		winRate: 17.8,
		top4Rate: 69.5,
		champions: [
			{ id: 'TFT13_Jayce', name: 'Jayce', cost: 5, starLevel: 2, items: ['Hand of Justice', 'Titans Resolve', 'Quicksilver'], isCarry: true },
			{ id: 'TFT13_Caitlyn', name: 'Caitlyn', cost: 4, starLevel: 2, items: ['Infinity Edge', 'Last Whisper'], isCarry: true },
			{ id: 'TFT13_Vi', name: 'Vi', cost: 5, starLevel: 2, items: [], isCarry: false },
			{ id: 'TFT13_Warwick', name: 'Warwick', cost: 4, starLevel: 2, items: [], isCarry: false },
			{ id: 'TFT13_Camille', name: 'Camille', cost: 2, starLevel: 2, items: [], isCarry: false },
			{ id: 'TFT13_Heimerdinger', name: 'Heimerdinger', cost: 5, starLevel: 2, items: [], isCarry: false }
		],
		traits: [
			{ name: 'Enforcer', count: 4 },
			{ name: 'Sniper', count: 2 },
			{ name: 'Academy', count: 2 }
		],
		levelGuide: [
			{ level: 5, stage: '2-5', champions: ['Camille', 'Darius', 'Vi', 'Caitlyn', 'Warwick'], winRate: 47.5 },
			{ level: 7, stage: '4-1', champions: ['Camille', 'Vi', 'Caitlyn', 'Warwick', 'Jayce', 'Urgot', 'Sevika'], winRate: 52.1 },
			{ level: 8, stage: '4-5', champions: ['Camille', 'Vi', 'Caitlyn', 'Warwick', 'Jayce', 'Urgot', 'Heimerdinger', 'Sevika'], winRate: 58.3 }
		],
		positioning: [
			{ row: 0, col: 1, championId: 'TFT13_Vi' },
			{ row: 0, col: 5, championId: 'TFT13_Jayce' },
			{ row: 1, col: 0, championId: 'TFT13_Camille' },
			{ row: 1, col: 6, championId: 'TFT13_Warwick' },
			{ row: 3, col: 0, championId: 'TFT13_Caitlyn' },
			{ row: 3, col: 6, championId: 'TFT13_Heimerdinger' }
		],
		tips: [
			'Jayce can flex AD or AP items',
			'Caitlyn as secondary carry',
			'Fast 8 for Jayce + Heimerdinger'
		]
	},
	{
		id: 'kogmaw-sniper',
		name: "Kog'Maw Snipers",
		tier: 'B',
		difficulty: 'Easy',
		playstyle: ['Reroll', 'lvl 6'],
		avgPlacement: 3.72,
		pickRate: 0.04,
		winRate: 15.2,
		top4Rate: 65.8,
		champions: [
			{ id: 'TFT13_KogMaw', name: "Kog'Maw", cost: 2, starLevel: 3, items: ['Guinsoos Rageblade', 'Runaans Hurricane', 'Giant Slayer'], isCarry: true },
			{ id: 'TFT13_Caitlyn', name: 'Caitlyn', cost: 4, starLevel: 2, items: [], isCarry: false },
			{ id: 'TFT13_Tristana', name: 'Tristana', cost: 2, starLevel: 2, items: [], isCarry: false },
			{ id: 'TFT13_Sion', name: 'Sion', cost: 3, starLevel: 2, items: ['Warmogs', 'Bramble Vest', 'Dragons Claw'], isCarry: false },
			{ id: 'TFT13_Vi', name: 'Vi', cost: 5, starLevel: 2, items: [], isCarry: false },
			{ id: 'TFT13_Lulu', name: 'Lulu', cost: 1, starLevel: 2, items: [], isCarry: false }
		],
		traits: [
			{ name: 'Sniper', count: 4 },
			{ name: 'Bruiser', count: 2 },
			{ name: 'Honeymancy', count: 2 }
		],
		levelGuide: [
			{ level: 5, stage: '2-5', champions: ['Lulu', "Kog'Maw", 'Tristana', 'Sion', 'Darius'], winRate: 48.2 },
			{ level: 6, stage: '3-2', champions: ['Lulu', "Kog'Maw", 'Tristana', 'Sion', 'Vi', 'Caitlyn'], winRate: 52.5 }
		],
		positioning: [
			{ row: 0, col: 1, championId: 'TFT13_Vi' },
			{ row: 0, col: 5, championId: 'TFT13_Sion' },
			{ row: 2, col: 3, championId: 'TFT13_Lulu' },
			{ row: 3, col: 0, championId: 'TFT13_KogMaw' },
			{ row: 3, col: 3, championId: 'TFT13_Tristana' },
			{ row: 3, col: 6, championId: 'TFT13_Caitlyn' }
		],
		tips: [
			"Slow roll at 6 for 3-star Kog'Maw",
			'Stack attack speed items on Kog',
			'Sion as primary tank'
		]
	}
];

// Get all comps sorted by tier
export function getComps(): Composition[] {
	const tierOrder = { 'S': 0, 'A': 1, 'B': 2, 'C': 3 };
	return [...CURATED_COMPS].sort((a, b) => tierOrder[a.tier] - tierOrder[b.tier]);
}

// Get comp by ID
export function getCompById(id: string): Composition | undefined {
	return CURATED_COMPS.find(c => c.id === id);
}
