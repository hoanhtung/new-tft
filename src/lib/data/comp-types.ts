// Composition Types for TFT Meta Clone

export interface CompChampion {
	id: string;
	name: string;
	cost: number;
	starLevel: 1 | 2 | 3;
	items: string[];
	isCarry: boolean;
}

export interface CompLevelGuide {
	level: number;
	stage: string;
	champions: string[];
	winRate?: number;
}

export interface CompPosition {
	row: number; // 0-3 (front to back)
	col: number; // 0-6 (left to right)
	championId: string;
}

export interface Composition {
	id: string;
	name: string;
	tier: 'S' | 'A' | 'B' | 'C';
	difficulty: 'Easy' | 'Medium' | 'Hard';
	playstyle: string[]; // e.g., ['Fast 9', 'Slow Roll']
	
	// Stats
	avgPlacement: number;
	pickRate: number;
	winRate: number;
	top4Rate: number;
	
	// Core composition
	champions: CompChampion[];
	traits: { name: string; count: number }[];
	
	// Leveling guide
	levelGuide: CompLevelGuide[];
	
	// Board positioning
	positioning: CompPosition[];
	
	// Tips
	tips?: string[];
	counters?: string[];
}

// Tier styling
export const TIER_COLORS: Record<Composition['tier'], string> = {
	'S': '#ff4444',
	'A': '#ff9933',
	'B': '#4da6ff',
	'C': '#808080'
};

export const DIFFICULTY_COLORS: Record<Composition['difficulty'], string> = {
	'Easy': '#4caf50',
	'Medium': '#ff9800',
	'Hard': '#f44336'
};
