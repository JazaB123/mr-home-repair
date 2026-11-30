import { Link } from 'react-router-dom';
import { IMAGES } from '@/data/images';
import { trackPhoneClick } from '@/lib/analytics';

const QUICK_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Our Services', path: '/our-services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'About Us', path: '/about-us' },
  { label: 'Get A Quote', path: '/get-a-quote' },
  { label: 'Contact Us', path: '/contact-us' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <img
              src={IMAGES.logoTransparentWhite}
              alt="Mr Home Repair"
              className="h-20 w-auto object-contain object-left"
            />
            <p className="text-sm leading-relaxed text-white/70">
              Family-run construction specialists based in Wynberg, Johannesburg. Quality
              guaranteed — done right the first time.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-brand-yellow">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-white/70 transition-colors hover:text-brand-yellow"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-brand-yellow">
              Contact
            </h3>
            <ul className="flex flex-col gap-2 text-sm text-white/70">
              <li>
                <span className="block font-medium text-white">Office</span>
                <a href="tel:0118875959" onClick={() => trackPhoneClick('0118875959')} className="hover:text-brand-yellow">011 887 5959</a>
              </li>
              <li>
                <span className="block font-medium text-white">Cell</span>
                <a href="tel:0823741485" onClick={() => trackPhoneClick('0823741485')} className="hover:text-brand-yellow">082 374 1485</a>
                {' '}|{' '}
                <a href="tel:0825761872" onClick={() => trackPhoneClick('0825761872')} className="hover:text-brand-yellow">082 576 1872</a>
              </li>
              <li>
                <span className="block font-medium text-white">Email</span>
                <a
                  href="mailto:mrhomerepair@absamail.co.za"
                  className="break-all hover:text-brand-yellow"
                >
                  mrhomerepair@absamail.co.za
                </a>
              </li>
            </ul>
          </div>

          {/* Address + hours */}
          <div>
            <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-brand-yellow">
              Address
            </h3>
            <address className="not-italic text-sm text-white/70">
              Unit A3, Hycol Mini Units
              <br />
              10 Carey Street
              <br />
              Wynberg, Johannesburg
            </address>
            <h3 className="mb-2 mt-6 font-display text-sm font-semibold uppercase tracking-widest text-brand-yellow">
              Hours
            </h3>
            <p className="text-sm text-white/70">Mon – Fri: 08:00 – 16:30</p>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/40">
          © {year} Mr Home Repair. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
