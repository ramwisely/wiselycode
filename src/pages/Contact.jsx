import { PageHeader, ContactForm } from '../components/sections'
import { COMPANY } from '../data/constants'

export default function Contact() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Let's start a conversation about your technology needs."
      />

      <section className="section-padding">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
            <div>
              <h2 className="text-2xl font-bold text-slate-50 tracking-tight mb-6">
                Get in Touch
              </h2>
              <p className="text-slate-400 text-[17px] leading-relaxed mb-10">
                Whether you have a specific project in mind or want to explore possibilities, we're here to help. Fill out the form and we'll get back to you within 24 hours.
              </p>
              <ul className="space-y-6">
                <li className="flex items-start gap-4 text-slate-400">
                  <svg
                    className="w-5 h-5 text-primary-500 shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span className="text-[16px]">{COMPANY.email}</span>
                </li>
                <li className="flex items-start gap-4 text-slate-400">
                  <svg
                    className="w-5 h-5 text-primary-500 shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span className="text-[16px]">{COMPANY.phone}</span>
                </li>
                <li className="flex items-start gap-4 text-slate-400">
                  <svg
                    className="w-5 h-5 text-primary-500 shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span className="text-[16px] leading-relaxed">{COMPANY.address}</span>
                </li>
              </ul>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
