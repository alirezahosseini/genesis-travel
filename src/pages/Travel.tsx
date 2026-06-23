import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFilter,
  faLocationDot,
  faStar,
  faArrowDownWideShort,
} from '@fortawesome/free-solid-svg-icons';
import DestinationCard from '../components/DestinationCard';
import siteData from '../data/siteData.json';

type Category = 'all' | 'beach' | 'mountain' | 'city' | 'tropical';
type SortOption = 'featured' | 'price-low' | 'price-high' | 'rating';

export default function Travel() {
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [priceRange, setPriceRange] = useState<number>(3000);
  const [showFilters, setShowFilters] = useState(false);
  const [destinationSearch, setDestinationSearch] = useState(
    searchParams.get('destination') || ''
  );

  const categories: { value: Category; label: string }[] = [
    { value: 'all', label: 'All Places' },
    { value: 'beach', label: 'Beach' },
    { value: 'mountain', label: 'Mountain' },
    { value: 'city', label: 'City' },
    { value: 'tropical', label: 'Tropical' },
  ];

  const filteredDestinations = useMemo(() => {
    let result = siteData.destinations.filter(
      (d) =>
        (selectedCategory === 'all' || d.category === selectedCategory) &&
        d.price <= priceRange &&
        (destinationSearch === '' ||
          d.location.toLowerCase().includes(destinationSearch.toLowerCase()) ||
          d.title.toLowerCase().includes(destinationSearch.toLowerCase()))
    );

    switch (sortBy) {
      case 'price-low':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
      default:
        result = [...result].sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return result;
  }, [selectedCategory, sortBy, priceRange]);

  return (
    <main className="min-h-screen bg-slate-50 pt-24">
      {/* Page header */}
      <section className="relative overflow-hidden bg-slate-900 py-20">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&q=80')",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl font-bold text-white sm:text-4xl md:text-5xl">
              Travel Destinations
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-300">
              Explore our handpicked destinations and find the perfect place for your next adventure.
              Use filters to narrow down your search.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters and results */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-8 rounded-2xl bg-white p-4 shadow-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((category) => (
                  <button
                    key={category.value}
                    onClick={() => setSelectedCategory(category.value)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      selectedCategory === category.value
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <div className="relative">
                  <FontAwesomeIcon
                    icon={faArrowDownWideShort}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="appearance-none rounded-full border border-slate-200 bg-white py-2 pl-9 pr-8 text-sm text-slate-700 outline-none focus:border-blue-500"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <FontAwesomeIcon icon={faFilter} className="h-3.5 w-3.5" />
                  Filters
                </button>
              </div>
            </div>

            {/* Advanced filters */}
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6 border-t border-slate-100 pt-6"
              >
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Max Price: ${priceRange}
                    </label>
                    <input
                      type="range"
                      min="500"
                      max="3000"
                      step="100"
                      value={priceRange}
                      onChange={(e) => setPriceRange(Number(e.target.value))}
                      className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600"
                    />
                    <div className="mt-1 flex justify-between text-xs text-slate-400">
                      <span>$500</span>
                      <span>$3000</span>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Location
                    </label>
                    <div className="relative">
                      <FontAwesomeIcon
                        icon={faLocationDot}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                    <input
                      type="text"
                      value={destinationSearch}
                      onChange={(e) => setDestinationSearch(e.target.value)}
                      placeholder="Search by location..."
                      className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-4 text-sm outline-none focus:border-blue-500"
                    />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Minimum Rating
                    </label>
                    <div className="flex items-center gap-2">
                      {[4, 4.5, 4.8, 5].map((rating) => (
                        <button
                          key={rating}
                          className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-amber-50 hover:text-amber-600"
                        >
                          <FontAwesomeIcon icon={faStar} className="h-3 w-3 text-amber-400" />
                          {rating}+
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Results count */}
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-slate-500">
              Showing <span className="font-semibold text-slate-900">{filteredDestinations.length}</span> destinations
            </p>
          </div>

          {/* Destinations grid */}
          {filteredDestinations.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredDestinations.map((destination, index) => (
                <motion.div
                  key={destination.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <DestinationCard destination={destination} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-white py-16 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <FontAwesomeIcon icon={faLocationDot} className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                No destinations found
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Try adjusting your filters to see more results.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setPriceRange(3000);
                  setDestinationSearch('');
                }}
                className="btn-primary mt-4 rounded-full px-6 py-2.5 text-sm font-semibold text-white"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
