import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faClock } from '@fortawesome/free-solid-svg-icons';
import BlogCard from '../components/BlogCard';
import siteData from '../data/siteData.json';

const categories = ['All', 'Travel Tips', 'Guides', 'Sustainability', 'Adventure'];

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    return siteData.blogPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-slate-50 pt-24">
      <section className="relative overflow-hidden bg-slate-900 py-20 sm:py-28">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1600&q=80')",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl font-bold text-white sm:text-4xl md:text-5xl">
              Travel Blog
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-300">
              Tips, guides, and stories to inspire your next adventure.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Search and filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="relative">
              <FontAwesomeIcon
                icon={faSearch}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 sm:w-64"
              />
            </div>
          </motion.div>

          {/* Featured post */}
          {selectedCategory === 'All' && searchQuery === '' && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-12 overflow-hidden rounded-3xl bg-white shadow-xl"
            >
              <div className="grid lg:grid-cols-2">
                <div className="aspect-video lg:aspect-auto">
                  <img
                    src={siteData.blogPosts[0].image}
                    alt={siteData.blogPosts[0].title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-12">
                  <span className="w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-600">
                    {siteData.blogPosts[0].category}
                  </span>
                  <h2 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">
                    {siteData.blogPosts[0].title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-slate-500">
                    {siteData.blogPosts[0].excerpt}
                  </p>
                  <div className="mt-6 flex items-center gap-4 text-xs text-slate-400">
                    <span>{siteData.blogPosts[0].date}</span>
                    <span className="flex items-center gap-1">
                      <FontAwesomeIcon icon={faClock} className="h-3 w-3" />
                      {siteData.blogPosts[0].readTime}
                    </span>
                    <span>By {siteData.blogPosts[0].author}</span>
                  </div>
                  <button className="btn-primary mt-6 w-fit rounded-full px-6 py-2.5 text-sm font-semibold text-white">
                    Read Article
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Posts grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <BlogCard post={post} />
              </motion.div>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-slate-500">No articles found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
