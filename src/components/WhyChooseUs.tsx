import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { useI18n } from '../i18n/useI18n'

type Reason = { icon: string; title: string; desc: string; color: string; iconBg: string }

function Card({ r, index }: { r: Reason; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`rounded-2xl border p-6 hover:shadow-lg transition-shadow ${r.color}`}
    >
      <div className={`w-12 h-12 rounded-xl ${r.iconBg} flex items-center justify-center text-2xl mb-4 shadow-sm`}>
        {r.icon}
      </div>
      <h3 className="font-extrabold text-gray-900 text-lg mb-2">{r.title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed">{r.desc}</p>
    </motion.div>
  )
}

export default function WhyChooseUs() {
  const { tr } = useI18n()
  const reasons = tr.why.reasons

  const headRef = useRef(null)
  const headInView = useInView(headRef, { once: true })

  return (
    <section id="why" className="py-24 bg-white relative overflow-hidden">
      {/* Subtle bg pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(circle, #f97316 1px, transparent 1px)',
        backgroundSize: '30px 30px',
      }} />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-bold text-orange-600 uppercase tracking-wider bg-orange-50 px-4 py-1.5 rounded-full mb-4">
            {tr.why.pill}
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            {tr.why.title}
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            {tr.why.subtitlePrefix}{' '}
            <span className="text-orange-500 font-bold">{tr.why.subtitleAccent}</span> {tr.why.subtitleSuffix}
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <Card key={r.title} r={r} index={i} />
          ))}
        </div>

        {/* Testimonial strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-8 md:p-12 text-white text-center"
        >
          <p className="text-2xl md:text-3xl font-bold leading-snug mb-6">
            {tr.why.testimonialQuote}
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-lg font-bold">
              {tr.why.testimonialName[0]}
            </div>
            <div className="text-left">
              <p className="font-bold text-sm">{tr.why.testimonialName}</p>
              <p className="text-orange-200 text-xs">{tr.why.testimonialRole}</p>
            </div>
            <div className="ml-4 flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-300 text-lg">⭐</span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
