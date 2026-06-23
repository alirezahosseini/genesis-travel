import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGlobe,
  faUsers,
  faAward,
  faHeart,
} from '@fortawesome/free-solid-svg-icons';

const stats = [
  { icon: faGlobe, value: '120+', label: 'Countries' },
  { icon: faUsers, value: '50K+', label: 'Happy Travelers' },
  { icon: faAward, value: '15', label: 'Years Experience' },
  { icon: faHeart, value: '4.9', label: 'Average Rating' },
];

const team = [
  {
    name: 'Alexandra Chen',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
  },
  {
    name: 'Marcus Johnson',
    role: 'Head of Operations',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
  },
  {
    name: 'Sofia Rivera',
    role: 'Travel Curator',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
  },
  {
    name: 'James Kim',
    role: 'Customer Experience',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
  },
];

export default function About() {
  return (
    <main className="min-h-screen bg-white pt-24">
      <section className="relative overflow-hidden bg-slate-900 py-20 sm:py-28">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=80')",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl font-bold text-white sm:text-4xl md:text-5xl">
              About Genesis
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-300 sm:text-base">
              We believe travel is the best way to discover yourself. Since 2009, we&apos;ve been
              crafting unforgettable journeys for adventurers around the world.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80"
                alt="Travel adventure"
                className="rounded-3xl shadow-2xl"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                Our Story
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-500 sm:text-base">
                Genesis began with a simple idea: make extraordinary travel accessible to everyone.
                What started as a small team of passionate explorers has grown into a global
                community of travelers, guides, and local experts dedicated to creating
                meaningful journeys.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-500 sm:text-base">
                We partner with local communities, prioritize sustainable tourism, and hand-select
                every destination to ensure authentic experiences that leave a positive impact.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-2xl bg-white p-6 text-center shadow-lg"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <FontAwesomeIcon icon={stat.icon} className="h-6 w-6" />
                </div>
                <p className="mt-4 text-3xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-sm text-slate-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Meet Our Team</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-slate-500">
              Passionate travelers and experienced professionals dedicated to your perfect trip.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="overflow-hidden rounded-2xl bg-white text-center shadow-lg"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="aspect-[3/4] w-full object-cover"
                />
                <div className="p-5">
                  <h3 className="font-bold text-slate-900">{member.name}</h3>
                  <p className="text-sm text-slate-500">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
