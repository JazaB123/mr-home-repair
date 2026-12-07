import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { fadeUp } from '@/animations/framer/variants';
import { PageHero } from '@/components/ui/PageHero';
import { FloatingInput } from '@/components/ui/FloatingInput';
import { FloatingTextarea } from '@/components/ui/FloatingTextarea';
import { Button } from '@/components/ui/Button';
import { api } from '@/lib/api';
import { WhatsAppBlock } from '@/components/ui/WhatsApp';
import { resetQuoteTracking, trackQuoteRequest } from '@/lib/analytics';
import type { QuoteFormData, FormStatus } from '@/types';

const EMPTY: QuoteFormData = {
  name: '',
  email: '',
  phone: '',
  serviceType: '',
  projectDescription: '',
  budget: '',
  timeline: '',
};

const SERVICE_OPTIONS = [
  { value: 'home-renovations', label: 'Home Renovations' },
  { value: 'building-alterations', label: 'Building Alterations' },
  { value: 'construction-projects', label: 'Construction Projects' },
];

const BUDGET_OPTIONS = [
  'Under R50,000',
  'R50,000 – R150,000',
  'R150,000 – R500,000',
  'R500,000 – R1,000,000',
  'Over R1,000,000',
];

const TIMELINE_OPTIONS = [
  'As soon as possible',
  'Within 1 month',
  '1 – 3 months',
  '3 – 6 months',
  '6+ months',
];

export function GetAQuote() {
  const [form, setForm] = useState<QuoteFormData>(EMPTY);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [error, setError] = useState('');

  const set = (field: keyof QuoteFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setError('');
    resetQuoteTracking();
    try {
      await api.submitQuote(form);
      trackQuoteRequest();
      setStatus('success');
      setForm(EMPTY);
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  const inputCls =
    'w-full rounded border border-gray-200 px-4 py-3 text-sm text-brand-black outline-none transition-colors focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow';

  return (
    <>
      <Helmet>
        <title>Get A Quote – Mr Home Repair</title>
        <meta
          name="description"
          content="Request a free quote for your renovation or construction project in Johannesburg. Mr Home Repair — quality done right, the first time."
        />
      </Helmet>

      <PageHero
        title="Get A Quote"
        subtitle="Share your idea and let's get the job done right!"
        backgroundImage="/images/thumb-exterior.jpg"
      />

      {/* Form */}
      <section className="bg-brand-gray py-16 lg:py-24">
        <div className="mx-auto max-w-2xl px-6 lg:px-12">
          <motion.div
            initial="initial"
            animate="animate"
            variants={fadeUp}
            className="rounded-lg bg-white p-8 shadow-md"
          >
            {status === 'success' ? (
              <div className="py-10 text-center">
                <div className="mb-4 text-5xl">✅</div>
                <h2 className="font-display text-2xl font-bold text-brand-black">
                  Quote request received!
                </h2>
                <p className="mt-3 text-brand-gray-mid">
                  Thank you for reaching out. We'll be in contact with you shortly.
                </p>
                <Button
                  className="mt-6"
                  onClick={() => setStatus('idle')}
                >
                  Send another request
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h2 className="font-display text-xl font-bold text-brand-black">
                  Your Details
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  <FloatingInput
                    id="name" label="Full Name *"
                    type="text" required autoComplete="name"
                    value={form.name} onChange={set('name')}
                  />
                  <FloatingInput
                    id="phone" label="Phone Number *"
                    type="tel" required autoComplete="tel"
                    value={form.phone} onChange={set('phone')}
                  />
                </div>

                <FloatingInput
                  id="email" label="Email Address *"
                  type="email" required autoComplete="email"
                  value={form.email} onChange={set('email')}
                />

                <hr className="border-gray-100" />
                <h2 className="font-display text-xl font-bold text-brand-black">
                  Project Details
                </h2>

                <div>
                  <label htmlFor="serviceType" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brand-gray-mid">
                    Service Type *
                  </label>
                  <select
                    id="serviceType" required
                    value={form.serviceType} onChange={set('serviceType')}
                    className={inputCls}
                  >
                    <option value="" disabled>Select a service…</option>
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>

                <FloatingTextarea
                  id="projectDescription" label="Project Description *"
                  required rows={5}
                  value={form.projectDescription} onChange={set('projectDescription')}
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="budget" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brand-gray-mid">
                      Estimated Budget
                    </label>
                    <select id="budget" value={form.budget} onChange={set('budget')} className={inputCls}>
                      <option value="">Select range…</option>
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="timeline" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brand-gray-mid">
                      Preferred Timeline
                    </label>
                    <select id="timeline" value={form.timeline} onChange={set('timeline')} className={inputCls}>
                      <option value="">Select timeline…</option>
                      {TIMELINE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {status === 'error' && (
                  <p className="rounded bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
                )}

                <Button
                  type="submit"
                  size="lg"
                  disabled={status === 'submitting'}
                  className="w-full"
                  data-wa-float-avoid
                >
                  {status === 'submitting' ? 'Sending…' : 'Submit Quote Request'}
                </Button>
              </form>
            )}
          </motion.div>
          <WhatsAppBlock className="mt-8" />
        </div>
      </section>
    </>
  );
}
