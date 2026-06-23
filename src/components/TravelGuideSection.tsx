import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function TravelGuideSection() {
  return (
    <section className="relative bg-white py-0">
      {/* Top image with torn paper mask */}
      <div className="relative h-[400px] w-full overflow-hidden sm:h-[500px] md:h-[600px]">
        <div
          className="torn-paper-mask absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1600&q=80')",
          }}
        />
        
        {/* Gradient overlay for better transition */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </div>

      {/* Content below */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 pb-24 pt-12 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl md:text-5xl">
            Discover Your Next
            <br />
            Adventure with Travel Guides
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-500 sm:text-base">
            Whether you&apos;re looking for a relaxing beach getaway or an adventurous
            mountain trek, we have the perfect itinerary for you.
          </p>
          <Link
            to="/travel"
            className="btn-primary mt-8 inline-block rounded-full px-7 py-3 text-sm font-semibold text-white"
          >
            Book your place now
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
