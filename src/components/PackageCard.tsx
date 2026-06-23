import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faCheck, faClock } from '@fortawesome/free-solid-svg-icons';

interface Package {
  id: number;
  title: string;
  category: string;
  price: number;
  image: string;
  features: string[];
  rating: number;
  duration: string;
}

export default function PackageCard({ pkg }: { pkg: Package }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group card-hover overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-lg"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
          {pkg.category}
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-bold text-slate-900">{pkg.title}</h3>
          <div className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-600">
            <FontAwesomeIcon icon={faStar} className="h-3 w-3" />
            {pkg.rating}
          </div>
        </div>
        
        <div className="mt-1 flex items-center gap-1 text-sm text-slate-500">
          <FontAwesomeIcon icon={faClock} className="h-3.5 w-3.5" />
          {pkg.duration}
        </div>
        
        <ul className="mt-4 space-y-2">
          {pkg.features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2 text-sm text-slate-600">
              <FontAwesomeIcon icon={faCheck} className="h-3.5 w-3.5 text-blue-500" />
              {feature}
            </li>
          ))}
        </ul>
        
        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <div>
            <span className="text-2xl font-bold text-slate-900">${pkg.price}</span>
            <span className="text-xs text-slate-400">/total</span>
          </div>
          <button className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700">
            Choose
          </button>
        </div>
      </div>
    </motion.div>
  );
}
