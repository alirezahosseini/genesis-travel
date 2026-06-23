import { useState } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faXmark } from '@fortawesome/free-solid-svg-icons';

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for occasional travelers',
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      { text: 'Access to 50+ destinations', included: true },
      { text: 'Basic search filters', included: true },
      { text: 'Email support', included: true },
      { text: 'Travel guides', included: true },
      { text: 'Priority booking', included: false },
      { text: 'Personal travel agent', included: false },
    ],
  },
  {
    name: 'Explorer',
    description: 'Best for frequent adventurers',
    monthlyPrice: 29,
    yearlyPrice: 290,
    popular: true,
    features: [
      { text: 'Access to 200+ destinations', included: true },
      { text: 'Advanced filters & sorting', included: true },
      { text: '24/7 priority support', included: true },
      { text: 'Exclusive travel guides', included: true },
      { text: 'Priority booking', included: true },
      { text: 'Personal travel agent', included: false },
    ],
  },
  {
    name: 'Nomad',
    description: 'For the ultimate travel experience',
    monthlyPrice: 79,
    yearlyPrice: 790,
    features: [
      { text: 'Unlimited destinations', included: true },
      { text: 'AI-powered recommendations', included: true },
      { text: 'Dedicated concierge', included: true },
      { text: 'VIP experiences', included: true },
      { text: 'Flight & hotel upgrades', included: true },
      { text: 'Personal travel agent', included: true },
    ],
  },
];

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <main className="min-h-screen bg-slate-50 pt-24">
      <section className="relative overflow-hidden bg-slate-900 py-20 sm:py-28">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600&q=80')",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl font-bold text-white sm:text-4xl md:text-5xl">
              Simple, Transparent Pricing
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-300">
              Choose the plan that fits your travel style. Upgrade or cancel anytime.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Toggle */}
          <div className="mb-12 flex items-center justify-center gap-4">
            <span className={`text-sm font-semibold ${!isYearly ? 'text-slate-900' : 'text-slate-400'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className="relative h-7 w-14 rounded-full bg-blue-600 transition-colors"
            >
              <span
                className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
                  isYearly ? 'left-8' : 'left-1'
                }`}
              />
            </button>
            <span className={`text-sm font-semibold ${isYearly ? 'text-slate-900' : 'text-slate-400'}`}>
              Yearly
            </span>
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-600">
              Save 20%
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg sm:p-8 ${
                  plan.popular ? 'ring-2 ring-blue-600' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -right-12 top-6 rotate-45 bg-blue-600 px-12 py-1 text-xs font-semibold text-white">
                    Popular
                  </div>
                )}
                <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                <p className="mt-2 text-sm text-slate-500">{plan.description}</p>
                <div className="mt-6">
                  <span className="text-4xl font-bold text-slate-900">
                    ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-sm text-slate-400">
                    /{isYearly ? 'year' : 'month'}
                  </span>
                </div>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm">
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full ${
                          feature.included ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        <FontAwesomeIcon icon={feature.included ? faCheck : faXmark} className="h-3 w-3" />
                      </span>
                      <span className={feature.included ? 'text-slate-700' : 'text-slate-400'}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`mt-8 w-full rounded-full py-3 text-sm font-semibold transition-all ${
                    plan.popular
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
