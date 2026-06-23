import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faQuoteLeft } from '@fortawesome/free-solid-svg-icons';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
}

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg sm:p-8"
    >
      <FontAwesomeIcon
        icon={faQuoteLeft}
        className="absolute right-6 top-6 h-10 w-10 text-blue-100"
      />
      
      <div className="flex gap-1 text-amber-400">
        {[...Array(testimonial.rating)].map((_, i) => (
          <FontAwesomeIcon key={i} icon={faStar} className="h-4 w-4" />
        ))}
      </div>
      
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        &ldquo;{testimonial.content}&rdquo;
      </p>
      
      <div className="mt-6 flex items-center gap-3">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="h-12 w-12 rounded-full object-cover ring-2 ring-blue-100"
          loading="lazy"
        />
        <div>
          <h4 className="text-sm font-bold text-slate-900">{testimonial.name}</h4>
          <p className="text-xs text-slate-500">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  );
}
