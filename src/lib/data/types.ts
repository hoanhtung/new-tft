// TFT Data Types from Community Dragon

export interface TFTChampion {
	apiName: string;
	name: string;
	cost: number;
	traits: string[];
	ability: {
		name: string;
		desc: string;
		icon: string;
		variables: Array<{
			name: string;
			value: number[];
		}>;
	};
	stats: {
		armor: number;
		attackSpeed: number;
		critChance: number;
		critMultiplier: number;
		damage: number;
		hp: number;
		initialMana: number;
		magicResist: number;
		mana: number;
		range: number;
	};
	icon: string;
	tileIcon: string;
	squareIcon: string;
}

export interface TFTItem {
	apiName: string;
	name: string;
	desc: string;
	effects: Record<string, number>;
	composition: string[];
	from: string[] | null;
	icon: string;
	unique: boolean;
	associatedTraits: string[];
}

export interface TFTTrait {
	apiName: string;
	name: string;
	desc: string;
	icon: string;
	effects: Array<{
		maxUnits: number;
		minUnits: number;
		style: number;
		variables: Record<string, number>;
	}>;
}

export interface TFTAugment {
	apiName: string;
	name: string;
	desc: string;
	effects: Record<string, number>;
	icon: string;
	associatedTraits: string[];
	unique: boolean;
}

export interface TFTSet {
	champions: TFTChampion[];
	traits: TFTTrait[];
	name: string;
	number: number;
}

export interface TFTData {
	items: TFTItem[];
	sets: Record<string, TFTSet>;
	setData: TFTSet[];
}

// Simplified types for UI display
export interface ChampionDisplay {
	id: string;
	name: string;
	cost: number;
	traits: string[];
	abilityName: string;
	abilityDesc: string;
	icon: string;
	stats: TFTChampion['stats'];
}

export interface ItemDisplay {
	id: string;
	name: string;
	desc: string;
	icon: string;
	isComponent: boolean;
	components: string[];
}

export interface TraitDisplay {
	id: string;
	name: string;
	desc: string;
	icon: string;
	breakpoints: Array<{
		units: number;
		style: 'bronze' | 'silver' | 'gold' | 'chromatic';
	}>;
}
