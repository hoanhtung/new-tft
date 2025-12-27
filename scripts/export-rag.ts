/**
 * RAG Export Script
 * 
 * Exports TFT data to RAG-friendly formats:
 * - Markdown files per entity (human readable)
 * - JSON files for vector embeddings
 * 
 * Run with: npx tsx scripts/export-rag.ts
 */

const CDRAGON_URL = 'https://raw.communitydragon.org/latest/cdragon/tft/en_us.json';

interface Champion {
	apiName: string;
	name: string;
	cost: number;
	traits: string[];
	ability: { name: string; desc: string };
}

interface Item {
	apiName: string;
	name: string;
	desc: string;
	composition: string[];
}

interface Trait {
	apiName: string;
	name: string;
	desc: string;
	effects: Array<{ minUnits: number; maxUnits: number; style: number }>;
}

interface TFTData {
	items: Item[];
	setData: Array<{
		name: string;
		number: number;
		champions: Champion[];
		traits: Trait[];
	}>;
}

function cleanDescription(desc: string): string {
	if (!desc) return '';
	return desc
		.replace(/<[^>]*>/g, ' ')
		.replace(/@[^@]*@/g, '')
		.replace(/\s+/g, ' ')
		.trim();
}

function championToMarkdown(champion: Champion): string {
	return `# ${champion.name}

**Cost:** ${champion.cost}
**Traits:** ${champion.traits.join(', ')}

## Ability: ${champion.ability?.name || 'Unknown'}

${cleanDescription(champion.ability?.desc || 'No description available.')}
`;
}

function championToJSON(champion: Champion) {
	return {
		id: champion.apiName,
		name: champion.name,
		cost: champion.cost,
		traits: champion.traits,
		abilityName: champion.ability?.name || '',
		abilityDesc: cleanDescription(champion.ability?.desc || ''),
		type: 'champion'
	};
}

function itemToMarkdown(item: Item): string {
	const isComponent = !item.composition || item.composition.length === 0;
	return `# ${item.name}

**Type:** ${isComponent ? 'Component' : 'Completed Item'}
${!isComponent ? `**Recipe:** ${item.composition.join(' + ')}\n` : ''}
## Description

${cleanDescription(item.desc)}
`;
}

function itemToJSON(item: Item) {
	return {
		id: item.apiName,
		name: item.name,
		desc: cleanDescription(item.desc),
		isComponent: !item.composition || item.composition.length === 0,
		components: item.composition || [],
		type: 'item'
	};
}

function traitToMarkdown(trait: Trait): string {
	const breakpoints = trait.effects
		.map(e => `${e.minUnits}${e.maxUnits ? `-${e.maxUnits}` : '+'}`)
		.join(', ');
	
	return `# ${trait.name}

**Breakpoints:** ${breakpoints}

## Description

${cleanDescription(trait.desc)}
`;
}

function traitToJSON(trait: Trait) {
	return {
		id: trait.apiName,
		name: trait.name,
		desc: cleanDescription(trait.desc),
		breakpoints: trait.effects.map(e => ({
			min: e.minUnits,
			max: e.maxUnits,
			style: e.style
		})),
		type: 'trait'
	};
}

async function main() {
	console.log('🚀 Fetching TFT data from Community Dragon...');
	
	const response = await fetch(CDRAGON_URL);
	if (!response.ok) {
		throw new Error(`Failed to fetch: ${response.statusText}`);
	}
	
	const data: TFTData = await response.json();
	const currentSet = data.setData.reduce((latest, set) => 
		set.number > (latest?.number ?? 0) ? set : latest
	, data.setData[0]);
	
	console.log(`📊 Processing Set ${currentSet.number}: ${currentSet.name}`);
	console.log(`   Champions: ${currentSet.champions.length}`);
	console.log(`   Traits: ${currentSet.traits.length}`);
	console.log(`   Items: ${data.items.length}`);
	
	// Build export data
	const exportData = {
		meta: {
			setNumber: currentSet.number,
			setName: currentSet.name,
			exportedAt: new Date().toISOString(),
			source: 'Community Dragon'
		},
		champions: currentSet.champions
			.filter(c => c.name && c.cost > 0)
			.map(championToJSON),
		items: data.items
			.filter(i => i.name && !i.apiName.includes('Augment'))
			.map(itemToJSON),
		traits: currentSet.traits
			.filter(t => t.name)
			.map(traitToJSON)
	};
	
	// Output as JSON (can be written to file in actual implementation)
	console.log('\n📄 Export Summary:');
	console.log(`   Champions: ${exportData.champions.length}`);
	console.log(`   Items: ${exportData.items.length}`);
	console.log(`   Traits: ${exportData.traits.length}`);
	
	console.log('\n✅ Export complete!');
	console.log('\nTo save to files, run this script with Node.js and add fs.writeFileSync calls.');
	
	// Print sample markdown
	console.log('\n--- Sample Champion Markdown ---');
	if (currentSet.champions[0]) {
		console.log(championToMarkdown(currentSet.champions[0]));
	}
	
	return exportData;
}

main().catch(console.error);
