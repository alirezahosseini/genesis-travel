import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowRight, faStar, faLocationDot } from '@fortawesome/free-solid-svg-icons';
import siteData from '../data/siteData.json';

export default function DestinationsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(1);
  const destinations = siteData.destinations.filter((d) => d.featured);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % destinations.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + destinations.length) % destinations.length);
  };

  const getPosition = (index: number) => {
    const diff = index - currentIndex;
    const len = destinations.length;
    let normalized = diff;
    if (diff > len / 2) normalized = diff - len;
    if (diff < -len / 2) normalized = diff + len;
    return normalized;
  };

  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl md:text-5xl">
            Escape to Top
            <br />
            Vacation Destinations
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-slate-500 sm:text-base">
            Discover the world&apos;s most popular vacation spots, from tropical beaches to
            vibrant cityscapes, perfect for creating unforgettable memories
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative flex h-[420px] items-center justify-center sm:h-[500px]">
          <AnimatePresence mode="popLayout">
            {destinations.map((destination, index) => {
              const position = getPosition(index);
              const isActive = position === 0;
              const isVisible = Math.abs(position) <= 2;

              if (!isVisible) return null;

              return (
                <motion.div
                  key={destination.id}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{
                    opacity: isActive ? 1 : 0.6 - Math.abs(position) * 0.15,
                    scale: isActive ? 1 : 0.75 - Math.abs(position) * 0.08,
                    x: position * 280,
                    zIndex: destinations.length - Math.abs(position),
                    filter: isActive ? 'blur(0px)' : `blur(${Math.abs(position) * 2}px)`,
                  }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                  className="absolute w-[280px] cursor-pointer sm:w-[320px] md:w-[360px]"
                >
                  <div
                    className={`relative overflow-hidden rounded-3xl shadow-2xl transition-shadow duration-500 ${
                      isActive ? 'shadow-2xl' : 'shadow-lg'
                    }`}
                    style={{ aspectRatio: '3/4' }}
                  >
                    <img
                      src={destination.image}
                      alt={destination.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                    
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    
                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                        >
                          <div className="mb-2 flex items-center gap-1 text-amber-400">
                            <FontAwesomeIcon icon={faStar} className="h-3.5 w-3.5" />
                            <span className="text-sm font-semibold text-white">
                              {destination.rating}
                            </span>
                            <span className="text-xs text-white/70">
                              ({destination.reviews} reviews)
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-white sm:text-2xl">
                            {destination.title}
                          </h3>
                          <div className="mt-1 flex items-center gap-1.5 text-white/80">
                            <FontAwesomeIcon icon={faLocationDot} className="h-3 w-3" />
                            <span className="text-sm">{destination.location}</span>
                          </div>
                          <div className="mt-3 flex items-center justify-between">
                            <span className="text-lg font-bold text-white">
                              ${destination.price}
                            </span>
                            <span className="text-xs text-white/70">
                              {destination.duration}
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Navigation buttons */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={prevSlide}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
            aria-label="Previous destination"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="h-4 w-4" />
          </button>
          <button
            onClick={nextSlide}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
            aria-label="Next destination"
          >
            <FontAwesomeIcon icon={faArrowRight} className="h-4 w-4" />
          </button>
        </div>

        {/* Dots indicator */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {destinations.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex
                  ? 'w-6 bg-blue-600'
                  : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
