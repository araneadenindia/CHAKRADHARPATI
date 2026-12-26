import React, { useEffect, useRef, useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { useContent } from '../context/ContentContext'
import { useScrollReveals } from '../hooks/useMotion'
import { PageHeader } from '../components/PageHeader'

interface FormState {
  name: string
  email: string
  phone: string
  purpose: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  phone?: string
  message?: string
}

export const ContactPage: React.FC = () => {
  const { content } = useContent()
  const { contact, socials } = content
  const ref = useRef<HTMLDivElement>(null)
  useScrollReveals(ref)

  const formEndpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined
  const isBackendConnected = Boolean(formEndpoint && formEndpoint.trim().length > 0)

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    purpose: 'Corporate / Institutional Training Session',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'demo-success' | 'sent' | 'error'>(
    'idle',
  )
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    document.title = 'Contact | CHAKRADHAR PATI'
  }, [])

  const validate = (): FormErrors => {
    const e: FormErrors = {}
    if (!form.name.trim() || form.name.trim().length < 2) {
      e.name = 'Please enter your full name.'
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      e.email = 'Please enter a valid email address.'
    }
    if (form.phone.trim() && !/^[0-9+\-\s()]{7,18}$/.test(form.phone.trim())) {
      e.phone = 'Please enter a valid phone number.'
    }
    if (!form.message.trim() || form.message.trim().length < 12) {
      e.message = 'Please include at least a short message (12+ characters).'
    }
    return e
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      setErrorMsg('Please fix the highlighted fields before submitting.')
      return
    }

    if (!isBackendConnected) {
      // Honest demo mode: never claim a submission was delivered without a backend
      setStatus('demo-success')
      setErrorMsg('')
      return
    }

    try {
      setStatus('submitting')
      setErrorMsg('')
      const res = await fetch(formEndpoint!, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error(`Server returned status ${res.status}`)
      setStatus('sent')
      setForm({
        name: '',
        email: '',
        phone: '',
        purpose: 'Corporate / Institutional Training Session',
        message: '',
      })
    } catch (err) {
      setStatus('error')
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to send your enquiry right now. Please use the phone or email links directly.',
      )
    }
  }

  return (
    <div ref={ref}>
      <PageHeader
        eyebrow="Direct Contact"
        title="Connect & Invite for a Session"
        subtitle="Use the verified contact details below for corporate training, keynote invitations, or educational collaborations."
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

            {/* Right Column: Accessible Enquiry Form */}
            <div className="lg:col-span-7" data-reveal data-reveal-delay="0.08">
              <div className="rounded-[26px] border border-[#d5e1f0] bg-white p-7 sm:p-10">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl font-bold tracking-tight text-[#071a38]">
                      Send an Enquiry
                    </h2>
                    <p className="mt-1.5 text-sm text-[#475569]">
                      Fill out the form below to prepare your invitation or message.
                    </p>
                  </div>

                  {!isBackendConnected && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-amber-900">
                      <AlertCircle className="h-3.5 w-3.5" />
                      Demo Mode • Not Connected
                    </span>
                  )}
                </div>

                {!isBackendConnected && (
                  <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
                    <strong>Delivery notice:</strong> No backend email/form endpoint is configured
                    (<code className="rounded bg-amber-100 px-1 py-0.5 font-mono">VITE_CONTACT_FORM_ENDPOINT</code>).
                    Submissions validate locally and are <strong>not delivered</strong>. For immediate contact, please call{' '}
                    <a href={`tel:${contact.primaryPhone.replace(/\s+/g, '')}`} className="font-semibold underline">
                      {contact.primaryPhone}
                    </a>{' '}
                    or email{' '}
                    <a href={`mailto:${contact.email}`} className="font-semibold underline">
                      {contact.email}
                    </a>
                    .
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-semibold text-[#071a38]">
                        Full Name <span className="text-red-600">*</span>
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
                      <label htmlFor="contact-email" className="block text-sm font-semibold text-[#071a38]">
                        Email Address <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, email: e.target.value }))
                          if (errors.email) setErrors((err) => ({ ...err, email: undefined }))
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-[#071a38] transition focus:outline-none focus:ring-2 focus:ring-[#2563eb]/35 ${
                          errors.email ? 'border-red-500 bg-red-50/30' : 'border-[#cbd5e1] bg-white focus:border-[#1a56db]'
                        }`}
                        placeholder="you@example.com"
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#071a38]">
                        Phone Number <span className="font-normal text-[#64748b]">(optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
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

                    <div>
                      <label htmlFor="contact-purpose" className="block text-sm font-semibold text-[#071a38]">
                        Enquiry Purpose
                      </label>
                      <select
                        id="contact-purpose"
                        value={form.purpose}
                        onChange={(e) => setForm((f) => ({ ...f, purpose: e.target.value }))}
                        className="mt-1.5 w-full rounded-xl border border-[#cbd5e1] bg-white px-4 py-3 text-sm text-[#071a38] transition focus:border-[#1a56db] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/35"
                      >
                        <option>Corporate / Institutional Training Session</option>
                        <option>Keynote Speaking Invitation</option>
                        <option>9SFS EDUPRO Enquiry</option>
                        <option>Harshateja School Enquiry</option>
                        <option>General Collaboration</option>
                      </select>
                    </div>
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

                  {/* Status Messages */}
                  {status === 'error' && errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {status === 'demo-success' && (
                    <div
                      role="status"
                      className="flex items-start gap-3 rounded-xl border border-blue-200 bg-[#eef4ff] p-4 text-sm text-[#0c2650]"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1a56db]" />
                      <div>
                        <p className="font-semibold">
                          Form validated successfully (Demo Mode — NOT delivered)
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#334155]">
                          No backend email service is connected in this build. Please send your message directly via{' '}
                          <a
                            href={`mailto:${contact.email}?subject=${encodeURIComponent(
                              form.purpose,
                            )}&body=${encodeURIComponent(
                              `Name: ${form.name}\nPhone: ${form.phone}\n\n${form.message}`,
                            )}`}
                            className="font-semibold text-[#1440a8] underline"
                          >
                            your email app ({contact.email})
                          </a>{' '}
                          or call {contact.primaryPhone}.
                        </p>
                      </div>
                    </div>
                  )}

                  {status === 'sent' && (
                    <div
                      role="status"
                      className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                      <span>Thank you! Your enquiry has been sent successfully.</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#071a38] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1a56db] disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                      <span>
                        {status === 'submitting'
                          ? 'Sending...'
                          : isBackendConnected
                            ? 'Send Enquiry'
                            : 'Validate Form (Demo Mode)'}
                      </span>
                    </button>

                    <a
                      href={`mailto:${contact.email}?subject=${encodeURIComponent(form.purpose)}`}
                      className="inline-flex items-center gap-2 rounded-full border border-[#d5e1f0] bg-white px-6 py-3.5 text-sm font-semibold text-[#071a38] transition hover:border-[#1a56db] hover:text-[#1440a8]"
                    >
                      <Mail className="h-4 w-4 text-[#1a56db]" />
                      <span>Open Email App</span>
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
