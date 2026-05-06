import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useI18n } from '../i18n/useI18n'

type Form = { name: string; phone: string; message: string }

export default function Contact() {
  const { tr } = useI18n()
  const [form, setForm] = useState<Form>({ name: '', phone: '', message: '' })
  const [errors, setErrors] = useState<Partial<Form>>({})
  const [submitted, setSubmitted] = useState(false)

  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  function validate() {
    const e: Partial<Form> = {}
    if (!form.name.trim()) e.name = tr.contact.errors.nameRequired
    if (!form.phone.trim()) e.phone = tr.contact.errors.phoneRequired
    else if (!/^[6-9]\d{9}$/.test(form.phone)) e.phone = tr.contact.errors.phoneInvalid
    return e
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setErrors({})
    setSubmitted(true)
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (errors[e.target.name as keyof Form]) setErrors({ ...errors, [e.target.name]: undefined })
  }

  return (
    <section id="contact" className="py-24 bg-white">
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
            {tr.contact.pill}
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            {tr.contact.title}
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            {tr.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Map + quick info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="rounded-3xl border border-orange-100 bg-white shadow-xl shadow-orange-100 overflow-hidden">
              <div className="px-6 py-5 border-b border-orange-50 flex items-center justify-between">
                <div>
                  <p className="text-sm font-extrabold text-gray-900">{tr.contact.mapTitle}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{tr.contact.mapNote}</p>
                </div>
                <a
                  href="https://www.google.com/maps?q=Karve%20Road%20Pune%20411004"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-orange-600 hover:text-orange-700"
                >
                  {tr.contact.directions}
                </a>
              </div>
              <div className="aspect-[16/10] sm:aspect-[16/9]">
                <iframe
                  title={tr.contact.mapTitle}
                  className="w-full h-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=Karve%20Road%20Pune%20411004&output=embed"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { icon: '📞', label: tr.contact.cards.call, value: '+91 98765 43210', href: 'tel:+919876543210' },
                {
                  icon: '💬',
                  label: tr.contact.cards.whatsapp,
                  value: 'wa.me/919876543210',
                  href: `https://wa.me/919876543210?text=${encodeURIComponent(tr.whatsapp.messageInfo)}`,
                },
                { icon: '📍', label: tr.contact.cards.address, value: tr.footer.address, href: '#' },
                { icon: '✉️', label: tr.contact.emailLabel, value: 'ghargutimess@gmail.com', href: 'mailto:ghargutimess@gmail.com' },
              ].map((i) => (
                <a
                  key={i.label}
                  href={i.href}
                  target={i.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-2xl border border-orange-100 bg-white px-4 py-3 hover:shadow-md transition-shadow"
                >
                  <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center text-lg flex-shrink-0">
                    {i.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider">{i.label}</p>
                    <p className="text-sm font-semibold text-gray-900 truncate">{i.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-orange-50 rounded-3xl p-7 sm:p-8 border border-orange-100"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-4 text-4xl"
                >
                  ✅
                </motion.div>
                <h3 className="text-2xl font-extrabold text-gray-900 mb-2">{tr.contact.thankYouTitle}</h3>
                <p className="text-gray-500 max-w-sm mb-6">
                  {tr.contact.thankYouBody}
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', message: '' }) }}
                  className="px-6 py-3 rounded-xl bg-orange-500 text-white font-bold hover:bg-orange-600 transition-colors"
                >
                  {tr.contact.fillAgain}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="mb-1">
                  <p className="text-sm font-extrabold text-gray-900">{tr.contact.formTitle}</p>
                  <p className="text-xs text-gray-500 mt-1">{tr.contact.afterSubmit}</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">{tr.contact.fullName}</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder={tr.contact.namePlaceholder}
                      className={`w-full px-4 py-3 rounded-xl border bg-white text-sm outline-none focus:ring-2 focus:ring-orange-300 transition ${errors.name ? 'border-red-400' : 'border-gray-200'}`}
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                  </div>
                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">{tr.contact.mobile}</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="9876543210"
                      maxLength={10}
                      className={`w-full px-4 py-3 rounded-xl border bg-white text-sm outline-none focus:ring-2 focus:ring-orange-300 transition ${errors.phone ? 'border-red-400' : 'border-gray-200'}`}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">{tr.contact.noteOptional}</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={3}
                    placeholder={tr.contact.notePlaceholder}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm outline-none focus:ring-2 focus:ring-orange-300 transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-extrabold text-sm hover:opacity-90 active:scale-95 transition-all shadow-xl shadow-orange-200"
                >
                  {tr.contact.submit}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
