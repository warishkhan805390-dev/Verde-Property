import { Search, RotateCcw } from 'lucide-react';
import { PropertyFilters } from '../types';
import { LOCATIONS, PROPERTY_TYPES } from '../data/propertiesData';

interface PropertyFilterBarProps {
  filters: PropertyFilters;
  onChange: (next: PropertyFilters) => void;
  onSearchSubmit: () => void;
  onReset: () => void;
  activeCount: number;
}

export function PropertyFilterBar({
  filters,
  onChange,
  onSearchSubmit,
  onReset,
  activeCount,
}: PropertyFilterBarProps) {
  const updateField = (key: keyof PropertyFilters, value: string) => {
    onChange({ ...filters, [key]: value });
  };

  const hasActiveFilters = Object.values(filters).some((v) => v !== '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  const controlClasses =
    'w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-700 bg-white border border-slate-200 rounded-md focus:outline-none focus:border-[#79B928] focus:ring-2 focus:ring-[#79B928]/20 transition-colors';

  return (
    <section
      aria-label="Property search filters"
      className="bg-white border-b border-slate-200/80 py-6 sm:py-8"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <form onSubmit={handleSubmit} className="space-y-3">
          {/* 2 rows x 4 columns on lg, 2 columns on sm, 1 column on mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* 1. Status */}
            <div>
              <label htmlFor="filter-status" className="sr-only">
                Property Status
              </label>
              <select
                id="filter-status"
                value={filters.status}
                onChange={(e) => updateField('status', e.target.value)}
                className={controlClasses}
              >
                <option value="">Any Status</option>
                <option value="For Sale">For Sale</option>
                <option value="For Rent">For Rent</option>
                <option value="New Launch">New Launch</option>
              </select>
            </div>

            {/* 2. Location */}
            <div>
              <label htmlFor="filter-location" className="sr-only">
                Neighborhood or Location
              </label>
              <select
                id="filter-location"
                value={filters.location}
                onChange={(e) => updateField('location', e.target.value)}
                className={controlClasses}
              >
                <option value="">Any Location</option>
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Bedrooms */}
            <div>
              <label htmlFor="filter-bedrooms" className="sr-only">
                Minimum Bedrooms
              </label>
              <select
                id="filter-bedrooms"
                value={filters.bedrooms}
                onChange={(e) => updateField('bedrooms', e.target.value)}
                className={controlClasses}
              >
                <option value="">Bedrooms</option>
                <option value="1">1+ Bedrooms</option>
                <option value="2">2+ Bedrooms</option>
                <option value="3">3+ Bedrooms</option>
                <option value="4">4+ Bedrooms</option>
              </select>
            </div>

            {/* 4. Bathrooms */}
            <div>
              <label htmlFor="filter-bathrooms" className="sr-only">
                Minimum Bathrooms
              </label>
              <select
                id="filter-bathrooms"
                value={filters.bathrooms}
                onChange={(e) => updateField('bathrooms', e.target.value)}
                className={controlClasses}
              >
                <option value="">Bathrooms</option>
                <option value="1">1+ Bathrooms</option>
                <option value="2">2+ Bathrooms</option>
                <option value="3">3+ Bathrooms</option>
                <option value="4">4+ Bathrooms</option>
              </select>
            </div>

            {/* 5. Property Type */}
            <div>
              <label htmlFor="filter-type" className="sr-only">
                Property Type
              </label>
              <select
                id="filter-type"
                value={filters.type}
                onChange={(e) => updateField('type', e.target.value)}
                className={controlClasses}
              >
                <option value="">Any Type</option>
                {PROPERTY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* 6. Min Price */}
            <div>
              <label htmlFor="filter-min-price" className="sr-only">
                Minimum Price
              </label>
              <input
                id="filter-min-price"
                type="number"
                min={0}
                step={500}
                placeholder="Min Price ($)"
                value={filters.minPrice}
                onChange={(e) => updateField('minPrice', e.target.value)}
                className={`${controlClasses} tabular-nums`}
              />
            </div>

            {/* 7. Max Price */}
            <div>
              <label htmlFor="filter-max-price" className="sr-only">
                Maximum Price
              </label>
              <input
                id="filter-max-price"
                type="number"
                min={0}
                step={500}
                placeholder="Max Price ($)"
                value={filters.maxPrice}
                onChange={(e) => updateField('maxPrice', e.target.value)}
                className={`${controlClasses} tabular-nums`}
              />
            </div>

            {/* 8. Search Button */}
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 min-h-[44px] px-5 py-2.5 inline-flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-wide text-white bg-[#79B928] hover:bg-[#679f20] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79B928]"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>Search</span>
              </button>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={onReset}
                  title="Reset all filters"
                  aria-label="Reset all filters"
                  className="min-h-[44px] px-3 text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {hasActiveFilters && (
            <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
              <span className="tabular-nums">
                Showing {activeCount}{' '}
                {activeCount === 1 ? 'property' : 'properties'} matching your
                criteria
              </span>
              <button
                type="button"
                onClick={onReset}
                className="text-[#5c8f1d] hover:underline font-medium cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
