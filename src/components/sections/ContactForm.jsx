import { useState } from 'react'

export default function ContactForm({ onSubmit }) {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (onSubmit) {
      onSubmit(e)
    } else {
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  const inputClass =
    'w-full px-5 py-3.5 rounded-xl bg-slate-950/50 border border-slate-700/80 text-slate-100 placeholder-slate-500 ' +
    'focus:outline-none focus:border-primary-500/60 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200'

  return (
    <form
      onSubmit={handleSubmit}
      className="card-base p-6 sm:p-8 lg:p-12 animate-fade-in"
    >
      <div className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
            Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className={inputClass}
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className={inputClass}
            placeholder="you@company.com"
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-slate-300 mb-2">
            Company
          </label>
          <input
            type="text"
            id="company"
            name="company"
            className={inputClass}
            placeholder="Your company"
          />
        </div>
        <div>
          <label htmlFor="service" className="block text-sm font-medium text-slate-300 mb-2">
            Service Interest
          </label>
          <input
            type="text"
            id="service"
            name="service"
            className={inputClass}
            placeholder="e.g., AI Chatbots, Digital Transformation"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            className={`${inputClass} resize-none`}
            placeholder="Tell us about your project or questions..."
          />
        </div>
        <button
          type="submit"
          disabled={submitted}
          className="w-full py-4 rounded-xl bg-primary-500 text-slate-950 font-semibold hover:bg-primary-400 active:scale-[0.99] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-primary-500/20"
        >
          {submitted ? 'Message Sent!' : 'Send Message'}
        </button>
      </div>
    </form>
  )
}
