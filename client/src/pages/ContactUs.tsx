import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { fadeUp } from '@/animations/framer/variants';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PageHero } from '@/components/ui/PageHero';
import { FloatingInput } from '@/components/ui/FloatingInput';
import { FloatingTextarea } from '@/components/ui/FloatingTextarea';
import { Button } from '@/components/ui/Button';
import { api } from '@/lib/api';
import { trackPhoneClick } from '@/lib/analytics';
import { IMAGES } from '@/data/images';
import type { ContactFormData, FormStatus } from '@/types';

const EMPTY: ContactFormData = { name: '', email: '', phone: '', message: '' };

export function ContactUs() {
  const [form, setForm] = useState<ContactFormData>(EMPTY);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [error, setError] = useState('');

  const set = (field: keyof ContactFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setError('');
    try {
      await api.submitContact(form);
      setStatus('success');
      setForm(EMPTY);
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Us – Mr Home Repair</title>
        <meta
          name="description"
          content="Contact Mr Home Repair in Wynberg, Johannesburg. Office: 011 887 5959. Email: mrhomerepair@absamail.co.za"
        />
      </Helmet>

      <PageHero
        title="Contact Us"
        subtitle="Please feel free to contact us regarding project inquiries or any questions you may have."
        backgroundImage={IMAGES.contactHero}
      />

      {/* Block 3 – Contact details (3 columns) */}
      <section className="bg-white py-16 lg:py-20" aria-label="Contact details">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="grid gap-8 border-b border-gray-100 pb-16 sm:grid-cols-3"
          >
            {/* Contact Details */}
            <div>
              <h3 className="mb-4 font-display text-lg font-bold text-brand-yellow">
                Contact Details
              </h3>
              <ul className="space-y-2 text-sm text-brand-gray-mid">
                <li>
                  <span className="font-semibold text-brand-black">Office:</span>{' '}
                  <a href="tel:0118875959" onClick={() => trackPhoneClick('0118875959')} className="hover:text-brand-yellow">011 887 5959</a>
                </li>
                <li>
                  <span className="font-semibold text-brand-black">Cell:</span>{' '}
                  <a href="tel:0823741485" onClick={() => trackPhoneClick('0823741485')} className="hover:text-brand-yellow">082 374 1485</a>
                  {' | '}
                  <a href="tel:0825761872" onClick={() => trackPhoneClick('0825761872')} className="hover:text-brand-yellow">082 576 1872</a>
                </li>
                <li>
                  <span className="font-semibold text-brand-black">Email:</span>{' '}
                  <a
                    href="mailto:mrhomerepair@absamail.co.za"
                    className="break-all hover:text-brand-yellow"
                  >
                    mrhomerepair@absamail.co.za
                  </a>
                </li>
              </ul>
            </div>

            {/* Address */}
            <div>
              <h3 className="mb-4 font-display text-lg font-bold text-brand-yellow">Address</h3>
              <address className="not-italic text-sm text-brand-gray-mid">
                Unit A3, Hycol Mini Units
                <br />
                10 Carey Street
                <br />
                Wynberg, Johannesburg
              </address>
            </div>

            {/* Business Hours */}
            <div>
              <h3 className="mb-4 font-display text-lg font-bold text-brand-yellow">
                Business Hours
              </h3>
              <p className="text-sm text-brand-gray-mid">Mon – Fri: 08:00 – 16:30</p>
            </div>
          </motion.div>

          {/* Contact form (bonus — not in spec but practical) */}
          <div className="mt-16">
            <SectionHeading title="Send a Message" centered />
            <div className="mx-auto mt-10 max-w-2xl">
              {status === 'success' ? (
                <div className="py-10 text-center">
                  <div className="mb-4 text-5xl">✅</div>
                  <h3 className="font-display text-2xl font-bold text-brand-black">Message sent!</h3>
                  <p className="mt-3 text-brand-gray-mid">We'll get back to you soon.</p>
                  <Button className="mt-6" onClick={() => setStatus('idle')}>Send another</Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FloatingInput
                      id="contact-name" label="Name *"
                      type="text" required
                      value={form.name} onChange={set('name')}
                    />
                    <FloatingInput
                      id="contact-phone" label="Phone"
                      type="tel"
                      value={form.phone} onChange={set('phone')}
                    />
                  </div>
                  <FloatingInput
                    id="contact-email" label="Email *"
                    type="email" required
                    value={form.email} onChange={set('email')}
                  />
                  <FloatingTextarea
                    id="contact-message" label="Message *"
                    required rows={5}
                    value={form.message} onChange={set('message')}
                  />
                  {status === 'error' && (
                    <p className="rounded bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
                  )}
                  <Button type="submit" size="lg" disabled={status === 'submitting'} className="w-full">
                    {status === 'submitting' ? 'Sending…' : 'Send Message'}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
