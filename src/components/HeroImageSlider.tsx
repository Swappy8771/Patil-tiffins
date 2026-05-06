import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

type Slide = {
  src: string
  alt: string
  title: string
  subtitle: string
}

export default function HeroImageSlider({
  slides,
  intervalMs = 5200,
}: {
  slides: Slide[]
  intervalMs?: number
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [dir, setDir] = useState<1 | -1>(1)
  const hoveredRef = useRef(false)

  const total = slides.length

  const safeIndex = useMemo(() => {
    if (total === 0) return 0
    return ((activeIndex % total) + total) % total
  }, [activeIndex, total])

  const go = (next: number) => {
    if (total <= 1) return
    setDir(next > safeIndex ? 1 : -1)
    setActiveIndex(next)
  }

  const next = () => go(safeIndex + 1)
  const prev = () => go(safeIndex - 1)

  useEffect(() => {
    if (total <= 1) return
    const id = window.setInterval(() => {
      if (hoveredRef.current) return
      setDir(1)
      setActiveIndex((i) => i + 1)
    }, intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs, total])

  const slide = slides[safeIndex]

  const variants = {
    enter: (d: 1 | -1) => ({ opacity: 0, x: d * 24, scale: 0.985 }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (d: 1 | -1) => ({ opacity: 0, x: d * -24, scale: 0.985 }),
  } as const

  return (
    <div
      onMouseEnter={() => { hoveredRef.current = true }}
      onMouseLeave={() => { hoveredRef.current = false }}
      className="relative w-full"
    >
      <div className="relative overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-2xl shadow-orange-100">
        <div className="aspect-[3/2] sm:aspect-[16/11] lg:aspect-[16/12]">
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.img
              key={slide.src + safeIndex}
              src={slide.src}
              alt={slide.alt}
              className="absolute inset-0 h-full w-full object-cover"
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              draggable={false}
            />
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/35 via-gray-900/0 to-transparent" />

          <div className="absolute left-5 right-5 bottom-5 sm:left-6 sm:right-6 sm:bottom-6">
            <div className="inline-flex flex-col gap-1 rounded-2xl bg-white/75 px-4 py-3 backdrop-blur-md border border-white/60 shadow-lg shadow-black/5">
              <p className="text-sm font-extrabold text-gray-900 leading-tight">{slide.title}</p>
              <p className="text-xs text-gray-600">{slide.subtitle}</p>
            </div>
          </div>
        </div>

        {/* Controls */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur border border-white/70 text-gray-800 shadow hover:bg-white transition"
            >
              <svg className="w-5 h-5 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur border border-white/70 text-gray-800 shadow hover:bg-white transition"
            >
              <svg className="w-5 h-5 mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Dots */}
      {total > 1 && (
        <div className="mt-4 flex items-center justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                i === safeIndex ? 'w-8 bg-orange-500' : 'w-2.5 bg-orange-200 hover:bg-orange-300'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
