// Simple i18n store for locale management
import { writable, derived } from 'svelte/store';
import { browser } from '$app/environment';

export type Locale = 'en' | 'vi';

// Get initial locale from localStorage or default to 'en'
function getInitialLocale(): Locale {
	if (browser) {
		const saved = localStorage.getItem('tft-locale');
		if (saved === 'vi' || saved === 'en') return saved;
		// Check browser language
		if (navigator.language.startsWith('vi')) return 'vi';
	}
	return 'en';
}

// Create writable store
export const locale = writable<Locale>(getInitialLocale());

// Persist to localStorage
if (browser) {
	locale.subscribe((value) => {
		localStorage.setItem('tft-locale', value);
	});
}

// Translations
const translations: Record<Locale, Record<string, string>> = {
	en: {
		// Nav
		'nav.home': 'Home',
		'nav.champions': 'Champions',
		'nav.items': 'Items',
		'nav.traits': 'Traits',
		'nav.comps': 'Comps',
		
		// Home
		'home.badge': 'Set 13 Compatible',
		'home.title': 'TFT META',
		'home.subtitle': 'DATABASE',
		'home.description': 'Dominate the convergence with real-time stats, optimal builds, and meta analysis for Teamfight Tactics.',
		'home.search': 'Search any champion, trait, or item...',
		'home.champions': 'Champions',
		'home.items': 'Items',
		'home.traits': 'Traits',
		'home.comps': 'Meta Comps',
		'home.tierList': 'Meta Tier List',
		'home.tierListDesc': 'Real-time win rates and top comps from MetaTFT API.',
		'home.champStats': 'Champion Stats',
		'home.champStatsDesc': 'Detailed ability info, mana costs, and recommended items.',
		
		// Champions
		'champs.title': 'Champion Database',
		'champs.subtitle': 'Browse {count} units from Set 13',
		'champs.search': 'Search by name or trait...',
		'champs.allCosts': 'All Costs',
		'champs.cost': 'Cost',
		
		// Items
		'items.title': 'Item Database',
		'items.subtitle': 'Build recipes and stats',
		'items.search': 'Search items...',
		'items.all': 'All Items',
		'items.components': 'Components',
		'items.completed': 'Completed',
		
		// Traits
		'traits.title': 'Trait Synergies',
		'traits.subtitle': 'Set 13 Classes & Origins',
		'traits.search': 'Search traits...',
		
		// Comps
		'comps.title': 'Team Compositions',
		'comps.subtitle': 'Live meta data • Updated every 30 min',
		'comps.refresh': 'Refresh Data',
		'comps.loading': 'Loading...',
		'comps.all': 'All',
		'comps.tier': 'Tier',
		'comps.avg': 'Avg',
		'comps.pick': 'Pick',
		'comps.win': 'Win',
		'comps.top4': 'Top4',
		'comps.noResults': 'No compositions found for this tier',
		'comps.dataSource': 'Data sourced from',
		
		// Common
		'common.loading': 'Loading...',
		'common.error': 'Error',
		'common.retry': 'Retry',
		'common.noResults': 'No results found',
	},
	vi: {
		// Nav
		'nav.home': 'Trang chủ',
		'nav.champions': 'Tướng',
		'nav.items': 'Trang bị',
		'nav.traits': 'Hệ',
		'nav.comps': 'Đội hình',
		
		// Home
		'home.badge': 'Hỗ trợ Mùa 13',
		'home.title': 'TFT META',
		'home.subtitle': 'CƠ SỞ DỮ LIỆU',
		'home.description': 'Thống trị đấu trường với thống kê thời gian thực, trang bị tối ưu và phân tích meta cho Đấu Trường Chân Lý.',
		'home.search': 'Tìm tướng, hệ hoặc trang bị...',
		'home.champions': 'Tướng',
		'home.items': 'Trang bị',
		'home.traits': 'Hệ',
		'home.comps': 'Đội hình Meta',
		'home.tierList': 'Bảng Xếp Hạng Meta',
		'home.tierListDesc': 'Tỉ lệ thắng và đội hình top từ MetaTFT API.',
		'home.champStats': 'Thống Kê Tướng',
		'home.champStatsDesc': 'Chi tiết kỹ năng, nội lực và trang bị đề xuất.',
		
		// Champions
		'champs.title': 'Cơ Sở Dữ Liệu Tướng',
		'champs.subtitle': 'Duyệt {count} tướng từ Mùa 13',
		'champs.search': 'Tìm theo tên hoặc hệ...',
		'champs.allCosts': 'Tất cả',
		'champs.cost': 'Tiền',
		
		// Items
		'items.title': 'Cơ Sở Dữ Liệu Trang Bị',
		'items.subtitle': 'Công thức và chỉ số',
		'items.search': 'Tìm trang bị...',
		'items.all': 'Tất cả',
		'items.components': 'Mảnh ghép',
		'items.completed': 'Hoàn chỉnh',
		
		// Traits
		'traits.title': 'Hệ Tộc',
		'traits.subtitle': 'Lớp và Tộc Mùa 13',
		'traits.search': 'Tìm hệ tộc...',
		
		// Comps
		'comps.title': 'Đội Hình',
		'comps.subtitle': 'Dữ liệu meta • Cập nhật mỗi 30 phút',
		'comps.refresh': 'Làm mới',
		'comps.loading': 'Đang tải...',
		'comps.all': 'Tất cả',
		'comps.tier': 'Hạng',
		'comps.avg': 'TB',
		'comps.pick': 'Chọn',
		'comps.win': 'Thắng',
		'comps.top4': 'Top4',
		'comps.noResults': 'Không tìm thấy đội hình cho hạng này',
		'comps.dataSource': 'Nguồn dữ liệu từ',
		
		// Common
		'common.loading': 'Đang tải...',
		'common.error': 'Lỗi',
		'common.retry': 'Thử lại',
		'common.noResults': 'Không tìm thấy kết quả',
	}
};

// Translation function
export function t(key: string, params?: Record<string, string | number>): string {
	let currentLocale: Locale = 'en';
	locale.subscribe(l => currentLocale = l)();
	
	let text = translations[currentLocale][key] || translations['en'][key] || key;
	
	// Replace params like {count}
	if (params) {
		Object.entries(params).forEach(([k, v]) => {
			text = text.replace(`{${k}}`, String(v));
		});
	}
	
	return text;
}

// Derived store for reactive translations
export const i18n = derived(locale, ($locale) => {
	return (key: string, params?: Record<string, string | number>): string => {
		let text = translations[$locale][key] || translations['en'][key] || key;
		
		if (params) {
			Object.entries(params).forEach(([k, v]) => {
				text = text.replace(`{${k}}`, String(v));
			});
		}
		
		return text;
	};
});

// Toggle locale
export function toggleLocale(): void {
	locale.update(l => l === 'en' ? 'vi' : 'en');
}
