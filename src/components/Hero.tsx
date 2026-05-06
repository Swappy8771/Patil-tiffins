import { motion } from 'framer-motion'
import { useI18n } from '../i18n/useI18n'
import HeroImageSlider from './HeroImageSlider'
import slide1 from '../assets/slide-1.svg'
import slide2 from '../assets/slide-2.svg'
import slide3 from '../assets/slide-3.svg'

export default function Hero() {
  const { lang, tr } = useI18n()
  const badges = tr.hero.badges
  const waInfoUrl = `https://wa.me/919876543210?text=${encodeURIComponent(tr.whatsapp.messageInfo)}`
  const waBookUrl = `https://wa.me/919876543210?text=${encodeURIComponent(tr.whatsapp.messageBookFood)}`

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 pt-20"
    >
      {/* Blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-200 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-yellow-200 rounded-full blur-3xl opacity-30 translate-y-1/2 -translate-x-1/4" />

      <div className="relative max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100/70 backdrop-blur border border-orange-200 mb-6 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-bold text-orange-700 tracking-wide">{tr.hero.locationPune}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-[1.05] mb-5"
          >
            {tr.hero.titleLine1}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
              {tr.hero.titleAccent1}
            </span>
            {tr.hero.titleComma}
            <br />
            {tr.hero.titleLine2Prefix}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
              {tr.hero.titleAccent2}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg text-gray-600 leading-relaxed mb-8 max-w-lg"
          >
            {tr.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <a
              href={waBookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold text-base shadow-xl shadow-orange-200 hover:shadow-orange-300 hover:scale-[1.02] transition-all text-center flex items-center justify-center gap-2"
            >
              <span>💬</span> {tr.hero.ctaWhatsApp}
            </a>
            <a
              href="#services"
              className="px-7 py-3.5 rounded-2xl border-2 border-orange-300 bg-white/60 backdrop-blur text-orange-700 font-bold text-base hover:bg-orange-50/60 transition-all text-center"
            >
              {tr.hero.ctaMenu}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-wrap gap-3"
          >
            {badges.map((b) => (
              <div
                key={b.text}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/70 backdrop-blur border border-orange-100 shadow-sm text-sm font-semibold text-gray-700"
              >
                <span>{b.icon}</span> {b.text}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — Slider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
          className="relative"
        >
          <HeroImageSlider
            slides={[
              { src: slide1, alt: tr.hero.slider[0].title, title: tr.hero.slider[0].title, subtitle: tr.hero.slider[0].subtitle },
              { src: slide2, alt: tr.hero.slider[1].title, title: tr.hero.slider[1].title, subtitle: tr.hero.slider[1].subtitle },
              { src: slide3, alt: tr.hero.slider[2].title, title: tr.hero.slider[2].title, subtitle: tr.hero.slider[2].subtitle },
            ]}
          />

          <div className="mt-4 flex items-center justify-center gap-3 text-xs text-gray-500">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur border border-orange-100 px-3 py-1.5 shadow-sm">
              <span className="text-yellow-500">⭐</span>
              <span className="font-bold text-gray-800">4.9 / 5</span>
              <span className="text-gray-500">{tr.hero.ratingCustomers}</span>
            </span>
            <a
              href={waInfoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur border border-orange-100 px-3 py-1.5 shadow-sm hover:bg-white transition"
            >
              <span className="text-green-600">💬</span>
              <span className="font-semibold text-gray-700">{lang === 'mr' ? 'WhatsApp' : 'WhatsApp'}</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-orange-400"
      >
        <span className="text-xs font-medium">{tr.hero.scrollDown}</span>
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </motion.div>
    </section>
  )
}
