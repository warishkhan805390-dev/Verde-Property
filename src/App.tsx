import { useEffect, useMemo, useRef, useState } from 'react';
import { LayoutGrid, List, Heart, ArrowRight } from 'lucide-react';
import { INITIAL_PROPERTIES } from './data/propertiesData';
import {
  PageView,
  Property,
  PropertyFilters,
  ServicePillar,
  UserProfile,
} from './types';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PropertyFilterBar } from './components/PropertyFilterBar';
import { ServicePillars } from './components/ServicePillars';
import { PropertyCard } from './components/PropertyCard';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import {
  AuthModal,
  ListPropertyModal,
  ServiceDetailModal,
} from './components/AuthAndListingModals';
import { BlogView, ContactView, TeamView } from './components/SecondaryViews';

const EMPTY_FILTERS: PropertyFilters = {
  status: '',
  location: '',
  bedrooms: '',
  bathrooms: '',
  type: '',
  minPrice: '',
  maxPrice: '',
};

const STORAGE_FAV_KEY = 'verde_property_favorites';
const STORAGE_USER_KEY = 'verde_property_user';
const STORAGE_CUSTOM_KEY = 'verde_property_custom';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [filters, setFilters] = useState<PropertyFilters>(EMPTY_FILTERS);
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc'>(
    'newest'
  );
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const [customProperties, setCustomProperties] = useState<Property[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CUSTOM_KEY);
      return raw ? (JSON.parse(raw) as Property[]) : [];
    } catch {
      return [];
    }
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_FAV_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_USER_KEY);
      return raw ? (JSON.parse(raw) as UserProfile) : null;
    } catch {
      return null;
    }
  });

  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [selectedService, setSelectedService] = useState<ServicePillar | null>(
    null
  );
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [listPropertyOpen, setListPropertyOpen] = useState(false);

  const resultsRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FAV_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_USER_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(customProperties));
    } catch {
      // Ignore storage errors
    }
  }, [customProperties]);

  const allProperties = useMemo(
    () => [...customProperties, ...INITIAL_PROPERTIES],
    [customProperties]
  );

  const filteredProperties = useMemo(() => {
    const minP = filters.minPrice ? Number(filters.minPrice) : null;
    const maxP = filters.maxPrice ? Number(filters.maxPrice) : null;
    const minBeds = filters.bedrooms ? Number(filters.bedrooms) : null;
    const minBaths = filters.bathrooms ? Number(filters.bathrooms) : null;

    const list = allProperties.filter((p) => {
      if (onlyFavorites && !favorites.includes(p.id)) return false;
      if (filters.status && p.status !== filters.status) return false;
      if (filters.location && p.location !== filters.location) return false;
      if (filters.type && p.type !== filters.type) return false;
      if (minBeds !== null && p.bedrooms < minBeds) return false;
      if (minBaths !== null && p.bathrooms < minBaths) return false;
      if (minP !== null && p.price < minP) return false;
      if (maxP !== null && p.price > maxP) return false;
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [allProperties, filters, sortBy, onlyFavorites, favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddProperty = (property: Property) => {
    setCustomProperties((prev) => [property, ...prev]);
    setCurrentPage('properties');
    setOnlyFavorites(false);
    setFilters(EMPTY_FILTERS);
  };

  const handleSearchSubmit = () => {
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleShowFavorites = () => {
    setOnlyFavorites(true);
    setCurrentPage('properties');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page: PageView) => {
    setCurrentPage(page);
    if (page !== 'properties') {
      setOnlyFavorites(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        user={user}
        onOpenAuth={() => setAuthModalOpen(true)}
        onLogout={() => setUser(null)}
        onOpenListProperty={() => setListPropertyOpen(true)}
        favoritesCount={favorites.length}
        onShowFavorites={handleShowFavorites}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            <HeroSection
              onPrimaryCta={() => {
                const el = document.getElementById('services');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            <PropertyFilterBar
              filters={filters}
              onChange={setFilters}
              onSearchSubmit={handleSearchSubmit}
              onReset={() => {
                setFilters(EMPTY_FILTERS);
                setOnlyFavorites(false);
              }}
              activeCount={filteredProperties.length}
            />

            <ServicePillars onReadMore={(srv) => setSelectedService(srv)} />

            {/* Recent Properties Section (matching reference screenshot) */}
            <section
              ref={resultsRef}
              aria-label="Recent properties"
              className="py-12 sm:py-16 bg-white"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-slate-900">
                      Recent <span className="text-[#79B928]">Properties</span>
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Handpicked homes, townhouses, and commercial spaces ready for
                      viewing.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setOnlyFavorites(false);
                      setCurrentPage('properties');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-[#5c8f1d] transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>View All Properties</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {filteredProperties.length === 0 ? (
                  <div className="py-14 px-6 text-center rounded-lg border border-slate-200 bg-slate-50">
                    <h3 className="font-display text-lg font-bold text-slate-900 mb-1">
                      No properties match those filters
                    </h3>
                    <p className="text-sm text-slate-600 mb-5">
                      Try broadening your price range or clearing location filters.
                    </p>
                    <button
                      type="button"
                      onClick={() => setFilters(EMPTY_FILTERS)}
                      className="min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#79B928] hover:bg-[#679f20] rounded-md cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProperties.slice(0, 6).map((property) => (
                      <PropertyCard
                        key={property.id}
                        property={property}
                        isFavorite={favorites.includes(property.id)}
                        onToggleFavorite={toggleFavorite}
                        onSelect={(p) => setSelectedProperty(p)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Proof & Client Outcomes Section */}
            <section
              aria-label="Client outcomes"
              className="bg-[#F8F9FA] border-t border-slate-200/70 py-12 sm:py-16"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 space-y-3">
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
                      Trusted across <span className="text-[#79B928]">619+</span>{' '}
                      closed residential and commercial deals
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      Every listing passes an itemized inspection and title review
                      before publication, keeping negotiations clear from first
                      walkthrough to closing day.
                    </p>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-5 bg-white rounded-lg border border-slate-200/80">
                      <div className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                        18 Days
                      </div>
                      <div className="text-xs text-slate-500 mt-1">
                        Median time from offer acceptance to closed escrow
                      </div>
                    </div>
                    <div className="p-5 bg-white rounded-lg border border-slate-200/80">
                      <div className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                        98.4%
                      </div>
                      <div className="text-xs text-slate-500 mt-1">
                        On-time occupancy across managed rental portfolios
                      </div>
                    </div>
                    <div className="p-5 bg-white rounded-lg border border-slate-200/80">
                      <div className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                        $0 Hidden
                      </div>
                      <div className="text-xs text-slate-500 mt-1">
                        Upfront closing sheets before any deposit is wired
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {currentPage === 'properties' && (
          <>
            <PropertyFilterBar
              filters={filters}
              onChange={setFilters}
              onSearchSubmit={handleSearchSubmit}
              onReset={() => {
                setFilters(EMPTY_FILTERS);
                setOnlyFavorites(false);
              }}
              activeCount={filteredProperties.length}
            />

            <section ref={resultsRef} className="py-10 sm:py-14 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-200/80">
                  <div>
                    <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                      {onlyFavorites ? 'Saved ' : 'Property '}
                      <span className="text-[#79B928]">Listings</span>
                    </h1>
                    <p className="text-sm text-slate-500 mt-1 tabular-nums">
                      {filteredProperties.length}{' '}
                      {filteredProperties.length === 1 ? 'property' : 'properties'}{' '}
                      available
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setOnlyFavorites((prev) => !prev)}
                      className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-md border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                        onlyFavorites
                          ? 'bg-[#79B928] border-[#79B928] text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-current' : ''}`}
                        aria-hidden="true"
                      />
                      <span className="tabular-nums">
                        Saved ({favorites.length})
                      </span>
                    </button>

                    <label className="sr-only" htmlFor="sort-properties">
                      Sort properties
                    </label>
                    <select
                      id="sort-properties"
                      value={sortBy}
                      onChange={(e) =>
                        setSortBy(
                          e.target.value as 'newest' | 'price-asc' | 'price-desc'
                        )
                      }
                      className="min-h-[40px] px-3 py-2 text-xs font-medium bg-white border border-slate-200 rounded-md text-slate-700 focus:outline-none focus:border-[#79B928]"
                    >
                      <option value="newest">Sort: Featured First</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                    </select>

                    <div className="hidden sm:flex items-center p-1 bg-slate-100 rounded-md">
                      <button
                        type="button"
                        onClick={() => setViewMode('grid')}
                        aria-label="Grid view"
                        className={`p-1.5 rounded-sm transition-colors cursor-pointer ${
                          viewMode === 'grid'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-500 hover:text-slate-900'
                        }`}
                      >
                        <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode('list')}
                        aria-label="List view"
                        className={`p-1.5 rounded-sm transition-colors cursor-pointer ${
                          viewMode === 'list'
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-500 hover:text-slate-900'
                        }`}
                      >
                        <List className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                {filteredProperties.length === 0 ? (
                  <div className="py-16 px-6 text-center rounded-lg border border-slate-200 bg-slate-50">
                    <h2 className="font-display text-lg font-bold text-slate-900 mb-1">
                      {onlyFavorites
                        ? 'You have no saved properties yet'
                        : 'No matching listings found'}
                    </h2>
                    <p className="text-sm text-slate-600 mb-5">
                      {onlyFavorites
                        ? 'Tap the heart icon on any home to save it to your shortlist.'
                        : 'Adjust or clear your active search filters to see all available listings.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setFilters(EMPTY_FILTERS);
                        setOnlyFavorites(false);
                      }}
                      className="min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#79B928] hover:bg-[#679f20] rounded-md cursor-pointer"
                    >
                      Show All Properties
                    </button>
                  </div>
                ) : (
                  <div
                    className={
                      viewMode === 'list'
                        ? 'space-y-5'
                        : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                    }
                  >
                    {filteredProperties.map((property) => (
                      <PropertyCard
                        key={property.id}
                        property={property}
                        isFavorite={favorites.includes(property.id)}
                        onToggleFavorite={toggleFavorite}
                        onSelect={(p) => setSelectedProperty(p)}
                        layout={viewMode}
                      />
                    ))}
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {currentPage === 'team' && (
          <TeamView
            onContactAdvisor={() => {
              setCurrentPage('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentPage === 'blog' && <BlogView />}

        {currentPage === 'contact' && <ContactView />}
      </main>

      {/* Clean Responsive Footer */}
      <footer className="bg-[#181B20] text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-3">
              <div className="font-display text-lg font-bold text-white">
                Verde Property
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Residential and commercial real estate brokerage built around
                verified inspections, transparent pricing, and dedicated local
                advisors.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
                Navigation
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigate('home')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigate('properties')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Properties
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigate('team')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Advisory Team
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigate('blog')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Market Journal
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
                Property Types
              </h3>
              <ul className="space-y-2 text-sm text-slate-400">
                {['Family Home', 'Townhouse', 'Apartment', 'Commercial'].map(
                  (type) => (
                    <li key={type}>
                      <button
                        type="button"
                        onClick={() => {
                          setFilters({ ...EMPTY_FILTERS, type });
                          setOnlyFavorites(false);
                          setCurrentPage('properties');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="hover:text-white transition-colors cursor-pointer"
                      >
                        {type}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
                Office Contact
              </h3>
              <div className="space-y-2 text-sm text-slate-400">
                <p>420 Market Street, Suite 300</p>
                <p className="tabular-nums">+1-234-567-8901</p>
                <p>hello@verdeproperty.com</p>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <span>© {new Date().getFullYear()} Verde Property. All rights reserved.</span>
            <span>Client-side showcase portal</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <PropertyDetailModal
        property={selectedProperty}
        isFavorite={
          selectedProperty ? favorites.includes(selectedProperty.id) : false
        }
        onToggleFavorite={toggleFavorite}
        onClose={() => setSelectedProperty(null)}
      />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onContactClick={() => {
          setCurrentPage('contact');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={(profile) => setUser(profile)}
      />

      <ListPropertyModal
        open={listPropertyOpen}
        onClose={() => setListPropertyOpen(false)}
        onAddProperty={handleAddProperty}
      />
    </div>
  );
}
