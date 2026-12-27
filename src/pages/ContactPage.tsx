import React, { useEffect, useRef, useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { useContent } from '../context/ContentContext'
import { useScrollReveals } from '../hooks/useMotion'
import { PageHeader } from '../components/PageHeader'

const WHATSAPP_NUMBER = '7672009136'

interface FormState {
  name: string
  phone: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  phone?: string
  subject?: string
  message?: string
}

export const ContactPage: React.FC = () => {
  const { content } = useContent()
  const { contact, socials } = content
  const ref = useRef<HTMLDivElement>(null)
  useScrollReveals(ref)

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    subject: 'Corporate / Institutional Training Session',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [readyUrl, setReadyUrl] = useState<string>('')
  const [preparedText, setPreparedText] = useState<string>('')
  const [copied, setCopied] = useState(false)
  const [formError, setFormError] = useState('')

  useEffect(() => {
    document.title = 'Contact | CHAKRADHAR PATI'
  }, [])

  const validate = (): FormErrors => {
    const e: FormErrors = {}
    if (!form.name.trim() || form.name.trim().length < 2) {
      e.name = 'Please enter your full name.'
    }
    const digitsOnly = form.phone.replace(/\D/g, '')
    if (!form.phone.trim() || digitsOnly.length < 10 || digitsOnly.length > 15) {
      e.phone = 'Please enter a valid phone number (10–15 digits).'
    }
    if (!form.subject.trim()) {
      e.subject = 'Please enter or select a subject / purpose.'
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      e.message = 'Please enter a message (at least 10 characters).'
    }
    return e
  }

  const buildWhatsAppMessage = () =>
    [
      'Hello Chakradhar Pati Sir,',
      '',
      `My Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Purpose: ${form.subject.trim()}`,
      '',
      'Message:',
      form.message.trim(),
      '',
      'I would like to connect with you.',
      '',
      'Thank you.',
    ].join('\n')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setReadyUrl('')
      setFormError('Please fix the highlighted fields before continuing to WhatsApp.')
      return
    }

    setFormError('')
    setCopied(false)
    const text = buildWhatsAppMessage()
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    setPreparedText(text)
    setReadyUrl(waUrl)

    // Open WhatsApp conversation directly with prefilled message (user clicks Send inside WhatsApp)
    window.open(waUrl, '_blank', 'noopener,noreferrer')
  }

  const handleCopyFallback = async () => {
    if (!preparedText) return
    try {
      await navigator.clipboard.writeText(preparedText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 3000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div ref={ref}>
      <PageHeader
        eyebrow="Direct Contact"
        title="Connect & Invite for a Session"
        subtitle="Use the verified phone numbers, email address, or send a prefilled WhatsApp enquiry directly."
      />

      <section className="bg-[#f4f7fc] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Verified Contact Details & Supplied Business Card */}
            <div className="space-y-6 lg:col-span-5" data-reveal>
              <div className="rounded-[26px] border border-[#d5e1f0] bg-white p-7 sm:p-8">
                <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#1a56db]">
                  Verified Contact Details
                </h2>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eef4ff] text-[#1440a8]">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#64748b]">
                        Phone
                      </p>
                      <div className="mt-1 flex flex-col gap-1">
                        <a
                          href={`tel:${contact.primaryPhone.replace(/\s+/g, '')}`}
                          className="text-base font-bold text-[#071a38] transition hover:text-[#1a56db]"
                        >
                          {contact.primaryPhone}
                        </a>
                        <a
                          href={`tel:${contact.alternatePhone.replace(/\s+/g, '')}`}
                          className="text-base font-bold text-[#071a38] transition hover:text-[#1a56db]"
                        >
                          {contact.alternatePhone}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eef4ff] text-[#1440a8]">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#64748b]">
                        Email
                      </p>
                      <a
                        href={`mailto:${contact.email}`}
                        className="mt-1 block break-all text-base font-bold text-[#071a38] transition hover:text-[#1a56db]"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eef4ff] text-[#1440a8]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#64748b]">
                        Address
                      </p>
                      <p className="mt-1 text-sm font-medium leading-relaxed text-[#071a38]">
                        {contact.address}
                      </p>
                      <p className="mt-1 text-xs text-[#64748b]">{contact.locationIdentity}</p>
                    </div>
                  </div>
                </div>

                {/* Confirmed social destinations only */}
                <div className="mt-8 border-t border-[#e2e8f0] pt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748b]">
                    Confirmed Social Channels
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {socials
                      .filter((s) => s.confirmed && s.url)
                      .map((social) => (
                        <a
                          key={social.id}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#d5e1f0] bg-[#f4f7fc] px-4 py-2 text-xs font-semibold text-[#071a38] transition hover:border-[#1a56db] hover:text-[#1440a8]"
                        >
                          <Instagram className="h-3.5 w-3.5 text-[#1a56db]" />
                          <span>{social.handle}</span>
                        </a>
                      ))}
                  </div>
                </div>
              </div>

              {/* Supplied contact business card image (Asset 06) */}
              <figure className="overflow-hidden rounded-[26px] border border-[#d5e1f0] bg-white p-3 shadow-sm">
                <img
                  src={contact.cardImage}
                  alt={contact.cardAlt}
                  className="h-auto w-full rounded-2xl object-contain"
                  loading="lazy"
                />
                <figcaption className="mt-3 px-2 pb-1 text-xs text-[#64748b]">
                  {contact.cardCaption}
                </figcaption>
              </figure>
            </div>

            {/* Right Column: Real WhatsApp Enquiry Form */}
            <div className="lg:col-span-7" data-reveal data-reveal-delay="0.08">
              <div className="rounded-[26px] border border-[#d5e1f0] bg-white p-7 sm:p-10">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl font-bold tracking-tight text-[#071a38]">
                      Send a WhatsApp Enquiry
                    </h2>
                    <p className="mt-1.5 text-sm text-[#475569]">
                      Your details will open directly inside WhatsApp prefilled to{' '}
                      <strong className="text-[#071a38]">{contact.primaryPhone}</strong>. Review and press Send inside WhatsApp.
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-900">
                    <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                    Direct WhatsApp
                  </span>
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-semibold text-[#071a38]">
                        Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, name: e.target.value }))
                          if (errors.name) setErrors((err) => ({ ...err, name: undefined }))
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-[#071a38] transition focus:outline-none focus:ring-2 focus:ring-[#2563eb]/35 ${
                          errors.name ? 'border-red-500 bg-red-50/30' : 'border-[#cbd5e1] bg-white focus:border-[#1a56db]'
                        }`}
                        placeholder="Your full name"
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#071a38]">
                        Phone Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, phone: e.target.value }))
                          if (errors.phone) setErrors((err) => ({ ...err, phone: undefined }))
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                        className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-[#071a38] transition focus:outline-none focus:ring-2 focus:ring-[#2563eb]/35 ${
                          errors.phone ? 'border-red-500 bg-red-50/30' : 'border-[#cbd5e1] bg-white focus:border-[#1a56db]'
                        }`}
                        placeholder="10-digit phone number"
                      />
                      {errors.phone && (
                        <p id="contact-phone-error" className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-sm font-semibold text-[#071a38]">
                      Subject / Purpose <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      list="enquiry-purposes"
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, subject: e.target.value }))
                        if (errors.subject) setErrors((err) => ({ ...err, subject: undefined }))
                      }}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-[#071a38] transition focus:outline-none focus:ring-2 focus:ring-[#2563eb]/35 ${
                        errors.subject ? 'border-red-500 bg-red-50/30' : 'border-[#cbd5e1] bg-white focus:border-[#1a56db]'
                      }`}
                      placeholder="Select or type your enquiry purpose"
                    />
                    <datalist id="enquiry-purposes">
                      <option value="Corporate / Institutional Training Session" />
                      <option value="Keynote Speaking Invitation" />
                      <option value="9SFS EDUPRO Enquiry" />
                      <option value="Chakri Talks Collaboration" />
                      <option value="Harshateja School Enquiry" />
                      <option value="General Collaboration" />
                    </datalist>
                    {errors.subject && (
                      <p id="contact-subject-error" className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-semibold text-[#071a38]">
                      Message <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, message: e.target.value }))
                        if (errors.message) setErrors((err) => ({ ...err, message: undefined }))
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-[#071a38] transition focus:outline-none focus:ring-2 focus:ring-[#2563eb]/35 ${
                        errors.message ? 'border-red-500 bg-red-50/30' : 'border-[#cbd5e1] bg-white focus:border-[#1a56db]'
                      }`}
                      placeholder="Share details about your session, organization, or enquiry..."
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {/* Honest WhatsApp Handoff & Fallback Panel */}
                  {readyUrl && (
                    <div
                      role="status"
                      className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-950"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                        <div>
                          <p className="font-bold">WhatsApp message prepared</p>
                          <p className="mt-1 text-xs leading-relaxed text-emerald-900">
                            A WhatsApp window was opened with your message prefilled. Please press{' '}
                            <strong>Send inside WhatsApp</strong> to deliver it (messages are not sent automatically).
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2.5">
                        <a
                          href={readyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-800"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Open WhatsApp Again</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyFallback}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-emerald-300 bg-white px-4 py-2 text-xs font-semibold text-emerald-900 transition hover:bg-emerald-100"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          <span>{copied ? 'Message Copied!' : 'Copy Message Fallback'}</span>
                        </button>
                        <a
                          href={`mailto:${contact.email}?subject=${encodeURIComponent(
                            form.subject,
                          )}&body=${encodeURIComponent(preparedText)}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#d5e1f0] bg-white px-4 py-2 text-xs font-semibold text-[#071a38] transition hover:border-[#1a56db]"
                        >
                          <Mail className="h-3.5 w-3.5 text-[#1a56db]" />
                          <span>Send via Email Instead</span>
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#071a38] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1a56db]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send Message</span>
                    </button>

                    <a
                      href={`tel:${contact.primaryPhone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-2 rounded-full border border-[#d5e1f0] bg-white px-6 py-3.5 text-sm font-semibold text-[#071a38] transition hover:border-[#1a56db] hover:text-[#1440a8]"
                    >
                      <Phone className="h-4 w-4 text-[#1a56db]" />
                      <span>Call {contact.primaryPhone}</span>
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
