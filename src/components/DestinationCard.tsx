import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faStar,
  faLocationDot,
  faClock,
  faUser,
} from '@fortawesome/free-solid-svg-icons';

interface Destination {
  id: number;
  title: string;
  location: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  duration: string;
  guests: number;
}

export default function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group card-hover overflow-hidden rounded-2xl bg-white shadow-lg"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={destination.image}
          alt={destination.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 backdrop-blur-sm">
          {destination.category}
        </div>
        <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-amber-600 backdrop-blur-sm">
          <FontAwesomeIcon icon={faStar} className="h-3 w-3" />
          {destination.rating}
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="text-lg font-bold text-slate-900">{destination.title}</h3>
        <div className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
          <FontAwesomeIcon icon={faLocationDot} className="h-3.5 w-3.5" />
          {destination.location}
        </div>
        <p className="mt-2 line-clamp-2 text-sm text-slate-500">
          {destination.description}
        </p>
        
        <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <FontAwesomeIcon icon={faClock} className="h-3.5 w-3.5" />
            {destination.duration}
          </span>
          <span className="flex items-center gap-1">
            <FontAwesomeIcon icon={faUser} className="h-3.5 w-3.5" />
            Up to {destination.guests}
          </span>
        </div>
        
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
          <div>
            <span className="text-xl font-bold text-blue-600">${destination.price}</span>
            <span className="text-xs text-slate-400">/person</span>
          </div>
          <button className="rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-600 transition-colors hover:bg-blue-600 hover:text-white">
            Book Now
          </button>
        </div>
      </div>
    </motion.div>
  );
}
