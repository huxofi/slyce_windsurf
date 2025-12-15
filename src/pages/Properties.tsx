import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, MapPin, Users, X } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { mockProperties } from '../data/properties';
import type { Property } from '../types';

const locations = ['All', 'Dubai', 'London', 'Bali', 'Alps'];
const types = ['All', 'Hotel', 'Villa', 'Apartment'];

export function Properties() {
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [squadOnly, setSquadOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProperties = useMemo(() => {
    return mockProperties.filter((property) => {
      if (selectedLocation !== 'All' && property.location !== selectedLocation) {
        return false;
      }
      if (selectedType !== 'All' && property.type !== selectedType) {
        return false;
      }
      if (squadOnly && !property.squadReady) {
        return false;
      }
      return true;
    });
  }, [selectedLocation, selectedType, squadOnly]);

  const clearFilters = () => {
    setSelectedLocation('All');
    setSelectedType('All');
    setSquadOnly(false);
  };

  const hasActiveFilters =
    selectedLocation !== 'All' || selectedType !== 'All' || squadOnly;

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            Explore <span className="text-electric-lime">Properties</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-grey-400 text-lg max-w-2xl"
          >
            Discover premium real estate opportunities across the globe. 
            Invest in the next Marriott. Stay in it like a boss.
          </motion.p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-20 z-40 bg-canvas/90 backdrop-blur-xl border-y border-white/10 py-4 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Desktop Filters */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2">
              <MapPin size={18} className="text-grey-400" />
              <span className="text-sm text-grey-400">Location:</span>
              <div className="flex gap-2">
                {locations.map((loc) => (
                  <button
                    key={loc}
                    onClick={() => setSelectedLocation(loc)}
                    className={`px-3 py-1 text-sm transition-colors ${
                      selectedLocation === loc
                        ? 'bg-electric-lime text-canvas'
                        : 'bg-surface text-grey-400 hover:text-white'
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-6 w-px bg-white/10" />

            <div className="flex items-center gap-2">
              <span className="text-sm text-grey-400">Type:</span>
              <div className="flex gap-2">
                {types.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-3 py-1 text-sm transition-colors ${
                      selectedType === type
                        ? 'bg-electric-lime text-canvas'
                        : 'bg-surface text-grey-400 hover:text-white'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-6 w-px bg-white/10" />

            <button
              onClick={() => setSquadOnly(!squadOnly)}
              className={`flex items-center gap-2 px-3 py-1 text-sm transition-colors ${
                squadOnly
                  ? 'bg-cyber-violet text-white'
                  : 'bg-surface text-grey-400 hover:text-white'
              }`}
            >
              <Users size={16} />
              Squad-Ready
            </button>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-sm text-grey-400 hover:text-white"
              >
                <X size={14} />
                Clear
              </button>
            )}
          </div>

          {/* Mobile Filter Toggle */}
          <div className="md:hidden flex items-center justify-between">
            <span className="text-sm text-grey-400">
              {filteredProperties.length} properties
            </span>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 bg-surface text-white"
            >
              <Filter size={16} />
              Filters
              {hasActiveFilters && (
                <span className="w-2 h-2 rounded-full bg-electric-lime" />
              )}
            </button>
          </div>

          {/* Mobile Filters Dropdown */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="md:hidden overflow-hidden"
              >
                <div className="pt-4 space-y-4">
                  <div>
                    <p className="text-sm text-grey-400 mb-2">Location</p>
                    <div className="flex flex-wrap gap-2">
                      {locations.map((loc) => (
                        <button
                          key={loc}
                          onClick={() => setSelectedLocation(loc)}
                          className={`px-3 py-1 text-sm ${
                            selectedLocation === loc
                              ? 'bg-electric-lime text-canvas'
                              : 'bg-surface text-grey-400'
                          }`}
                        >
                          {loc}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-grey-400 mb-2">Type</p>
                    <div className="flex flex-wrap gap-2">
                      {types.map((type) => (
                        <button
                          key={type}
                          onClick={() => setSelectedType(type)}
                          className={`px-3 py-1 text-sm ${
                            selectedType === type
                              ? 'bg-electric-lime text-canvas'
                              : 'bg-surface text-grey-400'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => setSquadOnly(!squadOnly)}
                    className={`flex items-center gap-2 px-3 py-2 text-sm ${
                      squadOnly
                        ? 'bg-cyber-violet text-white'
                        : 'bg-surface text-grey-400'
                    }`}
                  >
                    <Users size={16} />
                    Squad-Ready Only
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Property Grid */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedLocation}-${selectedType}-${squadOnly}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProperties.map((property, index) => (
                <PropertyCard key={property.id} property={property} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProperties.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <p className="text-grey-400 text-lg mb-4">
                No properties match your filters.
              </p>
              <Button variant="secondary" onClick={clearFilters}>
                Clear Filters
              </Button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}

function PropertyCard({ property, index }: { property: Property; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="overflow-hidden group cursor-pointer">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {property.sellingFast && (
            <motion.span
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="absolute top-4 left-4 px-3 py-1 bg-cyber-violet text-white text-xs font-semibold uppercase"
            >
              Selling Fast
            </motion.span>
          )}
          {property.squadReady && (
            <span className="absolute top-4 right-4 px-3 py-1 bg-electric-lime/20 border border-electric-lime text-electric-lime text-xs font-semibold uppercase flex items-center gap-1">
              <Users size={12} />
              Squad
            </span>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
        </div>

        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-bold text-lg group-hover:text-electric-lime transition-colors">
                {property.title}
              </h3>
              <p className="text-grey-400 text-sm flex items-center gap-1">
                <MapPin size={14} />
                {property.location}
              </p>
            </div>
            <span className="px-2 py-1 bg-white/10 text-xs uppercase">
              {property.type}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <p className="text-grey-400 text-xs uppercase">Entry Price</p>
              <p className="text-electric-lime font-bold">
                €{property.pricePerShare.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-grey-400 text-xs uppercase">Proj. ROI</p>
              <p className="font-bold">{property.apy}%</p>
            </div>
            <div>
              <p className="text-grey-400 text-xs uppercase">Occupancy</p>
              <p className="font-bold">{property.occupancy}%</p>
            </div>
          </div>

          <div className="relative h-2 bg-canvas rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${property.fundedPercentage}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="absolute inset-y-0 left-0 bg-electric-lime"
            />
          </div>
          <p className="text-xs text-grey-400 mt-2">
            {property.fundedPercentage}% Funded
          </p>
        </div>
      </Card>
    </motion.div>
  );
}
