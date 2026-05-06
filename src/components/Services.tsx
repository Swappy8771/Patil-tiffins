import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useI18n } from '../i18n/useI18n'

export default function Services() {
  const { tr } = useI18n()
  const plans = tr.services.plans
  const addons = tr.services.addons
  const weekMenu = tr.services.weekMenu

  const [activeDay, setActiveDay] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-bold text-orange-600 uppercase tracking-wider bg-orange-50 px-4 py-1.5 rounded-full mb-4">
            {tr.services.pill}
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            {tr.services.title}
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            {tr.services.subtitle}
          </p>
        </motion.div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-3xl bg-white border-2 p-6 shadow-sm hover:shadow-xl transition-shadow ${plan.color}`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-4 py-1 rounded-full shadow-md whitespace-nowrap">
                  🌟 {plan.badge}
                </div>
              )}

              <div className="text-center mb-5 pt-2">
                <span className="text-4xl">{plan.emoji}</span>
                <h3 className="text-xl font-extrabold text-gray-900 mt-2">{plan.name}</h3>
                <div className="mt-2">
                  <span className="text-3xl font-extrabold text-orange-500">{plan.price}</span>
                  <span className="text-gray-400 text-sm ml-1">{plan.per}</span>
                </div>
                <p className="text-xs text-green-600 font-semibold mt-1 bg-green-50 inline-block px-2 py-0.5 rounded-full">
                  📅 {plan.monthly}
                </p>
              </div>

              <ul className="space-y-2 mb-6">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-green-500 font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/919876543210?text=${encodeURIComponent(tr.whatsapp.messageBookFood)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full py-3 rounded-xl text-white font-bold text-sm text-center transition-all hover:scale-105 shadow-lg ${plan.btnClass}`}
              >
                {tr.services.bookNow}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Weekly Menu */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-extrabold text-gray-900 text-center mb-8">
            {tr.services.weeklyMenuTitle}
          </h3>

          {/* Day tabs */}
          <div className="flex flex-wrap gap-2 justify-center mb-6">
            {weekMenu.map((d, i) => (
              <button
                key={d.day}
                onClick={() => setActiveDay(i)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeDay === i
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-200'
                    : 'bg-white border border-gray-200 text-gray-600 hover:border-orange-300'
                }`}
              >
                {d.day}
              </button>
            ))}
          </div>

          <motion.div
            key={activeDay}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto bg-white rounded-2xl border border-orange-100 shadow-lg p-6"
          >
            <p className="text-center text-sm font-bold text-orange-500 uppercase tracking-wider mb-5">
              {weekMenu[activeDay].day}
              {tr.services.dayMenuSuffix}
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-orange-50 rounded-xl p-4">
                <p className="text-xs font-bold text-orange-600 mb-2">{tr.services.lunchLabel}</p>
                <p className="text-gray-800 font-medium text-sm">{weekMenu[activeDay].lunch}</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-4">
                <p className="text-xs font-bold text-blue-600 mb-2">{tr.services.dinnerLabel}</p>
                <p className="text-gray-800 font-medium text-sm">{weekMenu[activeDay].dinner}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Add-ons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-extrabold text-gray-900 text-center mb-8">
            {tr.services.addonsTitle}
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {addons.map((a) => (
              <div
                key={a.name}
                className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-orange-200 transition-all group"
              >
                <span className="text-3xl group-hover:scale-110 transition-transform">{a.icon}</span>
                <div>
                  <p className="font-bold text-gray-800 text-sm">{a.name}</p>
                  <p className="text-orange-500 font-semibold text-sm">{a.price}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
