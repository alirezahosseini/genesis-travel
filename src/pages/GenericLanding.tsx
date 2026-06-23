import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faRocket,
  faBuilding,
  faGraduationCap,
  faHouse,
  faTruck,
  faBriefcase,
  faCloud,
  faCheck,
} from '@fortawesome/free-solid-svg-icons';

const pageContent: Record<string, { title: string; subtitle: string; icon: typeof faRocket; color: string; image: string; features: string[] }> = {
  saas: {
    title: 'SaaS Solutions',
    subtitle: 'Powerful cloud-based tools to scale your business efficiently.',
    icon: faCloud,
    color: 'bg-indigo-600',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80',
    features: ['Cloud Infrastructure', 'Real-time Analytics', 'Team Collaboration', 'API Access'],
  },
  startup: {
    title: 'Startup Growth',
    subtitle: 'Launch fast and grow faster with our startup-focused platform.',
    icon: faRocket,
    color: 'bg-rose-600',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=1200&q=80',
    features: ['MVP Development', 'Investor Ready', 'Scalable Architecture', 'Growth Tools'],
  },
  enterprise: {
    title: 'Enterprise Suite',
    subtitle: 'Secure, compliant solutions designed for large organizations.',
    icon: faBuilding,
    color: 'bg-slate-800',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80',
    features: ['SSO & Security', 'Dedicated Support', 'Custom Integrations', 'SLA Guarantee'],
  },
  'e-learning': {
    title: 'E-Learning Platform',
    subtitle: 'Engaging educational experiences for learners worldwide.',
    icon: faGraduationCap,
    color: 'bg-emerald-600',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=1200&q=80',
    features: ['Interactive Courses', 'Progress Tracking', 'Certifications', 'Live Classes'],
  },
  'real-estate': {
    title: 'Real Estate Solutions',
    subtitle: 'Modern tools for property listings and client management.',
    icon: faHouse,
    color: 'bg-amber-600',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80',
    features: ['Property Listings', 'Virtual Tours', 'Client CRM', 'Market Analytics'],
  },
  logistics: {
    title: 'Logistics Management',
    subtitle: 'End-to-end supply chain visibility and optimization.',
    icon: faTruck,
    color: 'bg-cyan-600',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80',
    features: ['Route Optimization', 'Real-time Tracking', 'Warehouse Mgmt', 'Fleet Analytics'],
  },
  agency: {
    title: 'Creative Agency',
    subtitle: 'Stunning digital experiences that elevate your brand.',
    icon: faBriefcase,
    color: 'bg-violet-600',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&q=80',
    features: ['Brand Strategy', 'Web Design', 'Marketing', 'Content Creation'],
  },
};

export default function GenericLanding({ page }: { page: string }) {
  const content = pageContent[page] || pageContent.saas;

  return (
    <main className="min-h-screen bg-white pt-24">
      {/* Hero */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${content.image})` }}
        >
          <div className="absolute inset-0 bg-slate-900/70" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${content.color} text-white`}>
              <FontAwesomeIcon icon={content.icon} className="h-8 w-8" />
            </div>
            <h1 className="mt-6 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
              {content.title}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-200 sm:text-base">
              {content.subtitle}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/pricing"
                className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
              >
                Get Started
              </Link>
              <Link
                to="/contact"
                className="rounded-full border border-white/30 bg-white/10 px-8 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                Contact Sales
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Key Features</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-slate-500">
              Everything you need to succeed, built into one powerful platform.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {content.features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-6 text-center"
              >
                <div className={`mx-auto flex h-12 w-12 items-center justify-center rounded-xl ${content.color} text-white`}>
                  <FontAwesomeIcon icon={faCheck} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold text-slate-900">{feature}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`${content.color} py-16`}>
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Ready to transform your business?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/80">
            Join thousands of companies already using Genesis to power their growth.
          </p>
          <Link
            to="/pricing"
            className="mt-6 inline-block rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
          >
            View Pricing
          </Link>
        </div>
      </section>
    </main>
  );
}
