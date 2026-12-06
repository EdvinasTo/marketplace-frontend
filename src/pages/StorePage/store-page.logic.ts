import type { Catalogs } from '../../service/catalog';
import type { CatalogItem, ProductListQuery } from '../../service/products';
import { toggleSelectedId } from '../../components/StoreFilterDropdown/store-filter-dropdown.logic';
import { STORE_FILTER_GROUPS, type SortOption, type StoreFilterKey } from './store-page.constants';

export type SelectedFilters = Record<StoreFilterKey, string[]>;

export interface ActiveFilter {
	key: StoreFilterKey;
	id: string;
	name: string;
	groupName: string;
}

export function getInitialFilters(): SelectedFilters {
	return { categories: [], regions: [], platforms: [] };
}

export function getActiveFilters(selected: SelectedFilters, catalogs: Catalogs): ActiveFilter[] {
	return STORE_FILTER_GROUPS.flatMap(({ key, label }) =>
		selected[key].flatMap((id) => {
			const item = catalogs[key].find((catalogItem) => catalogItem.id === id);
			return item ? [{ key, id, name: item.name, groupName: label }] : [];
		}),
	);
}

export const toggleFilter = toggleSelectedId;

export function getStoreQuery(
	page: number,
	filters: SelectedFilters,
	sort: SortOption,
	search?: string,
): ProductListQuery {
	return {
		page,
		search,
		categories: filters.categories,
		regions: filters.regions,
		platforms: filters.platforms,
		sort: sort.sort,
		direction: sort.direction,
	};
}

export function getSortOption(id: string, options: SortOption[]) {
	return options.find((option) => option.id === id) ?? options[0];
}

export function getCatalogItems(catalogs: Catalogs, key: StoreFilterKey): CatalogItem[] {
	return catalogs[key];
}

export type { StoreFilterKey };
