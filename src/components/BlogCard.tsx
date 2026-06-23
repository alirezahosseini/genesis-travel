import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock, faArrowRight } from '@fortawesome/free-solid-svg-icons';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
}

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group card-hover overflow-hidden rounded-2xl bg-white shadow-lg"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute left-4 top-4 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
          {post.category}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span>{post.date}</span>
          <span className="h-1 w-1 rounded-full bg-slate-300" />
          <span className="flex items-center gap-1">
            <FontAwesomeIcon icon={faClock} className="h-3 w-3" />
            {post.readTime}
          </span>
        </div>
        
        <h3 className="mt-3 text-lg font-bold leading-tight text-slate-900 transition-colors group-hover:text-blue-600">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-slate-500">{post.excerpt}</p>
        
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs font-medium text-slate-600">By {post.author}</span>
          <Link
            to="/blog"
            className="flex items-center gap-1 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
          >
            Read more
            <FontAwesomeIcon icon={faArrowRight} className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
