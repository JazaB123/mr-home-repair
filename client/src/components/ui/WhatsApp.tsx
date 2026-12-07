import { useEffect, useState } from 'react';
import type { SVGProps } from 'react';
import type { WhatsAppCta } from '@/lib/analytics';
import { cx } from '@/lib/utils';

/**
 * WhatsApp links. Clicks are tracked by the single delegated listener
 * (useOutboundClickTracking) via the wa.me href + data-wa-cta attribute,
 * so do NOT add onClick tracking here.
 */
export const WHATSAPP_NUMBER = '27823741485';

const PREFILL: Record<WhatsAppCta, string> = {
  message: "Hi Mr Home Repair, I'd like a quote for a renovation. My name is ",
  call_request:
    'Hi Mr Home Repair, please call me on WhatsApp about a renovation quote. My name is ',
};

export function whatsappHref(cta: WhatsAppCta) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(PREFILL[cta])}`;
}

const linkProps = (cta: WhatsAppCta) => ({
  href: whatsappHref(cta),
  target: '_blank',
  rel: 'noopener noreferrer',
  'data-wa-cta': cta,
});

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  );
}

const ARIA = 'Chat with Mr Home Repair on WhatsApp';
const ARIA_CALL = 'Ask Mr Home Repair to call you on WhatsApp';

/**
 * Fixed bottom-right button on every page. Hides itself while any element
 * marked [data-wa-float-avoid] (e.g. a form's submit button) is on screen, so
 * it never covers it on small screens.
 */
export function WhatsAppFloatingButton() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const observed = new Set<Element>();
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setHidden(visible.size > 0);
    });
    const sync = () => {
      const current = new Set(document.querySelectorAll('[data-wa-float-avoid]'));
      current.forEach((el) => {
        if (!observed.has(el)) {
          observed.add(el);
          io.observe(el);
        }
      });
      observed.forEach((el) => {
        if (!current.has(el)) {
          observed.delete(el);
          visible.delete(el);
          io.unobserve(el);
        }
      });
      setHidden(visible.size > 0);
    };
    sync();
    // Pages mount/unmount on navigation; re-scan when the DOM changes.
    let raf = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(sync);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <a
      {...linkProps('message')}
      aria-label={ARIA}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className={cx(
        'wa-float fixed z-40 flex min-h-[56px] min-w-[56px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 font-sans text-base font-bold text-[#06291f] shadow-[0_6px_20px_rgba(0,0,0,0.25)] transition-all duration-300 hover:bg-[#1ebe5b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/50 max-[359px]:px-0',
        hidden && 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <WhatsAppIcon className="h-7 w-7 shrink-0 text-white" />
      <span className="max-[359px]:hidden">WhatsApp us</span>
    </a>
  );
}

/** Compact button for the mobile header, beside the menu button. */
export function WhatsAppHeaderButton({ className }: { className?: string }) {
  return (
    <a
      {...linkProps('message')}
      aria-label={ARIA}
      className={cx(
        'flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#25D366] px-3 font-sans text-sm font-bold text-[#06291f] shadow-md transition-colors hover:bg-[#1ebe5b]',
        className,
      )}
    >
      <WhatsAppIcon className="h-5 w-5 text-white" />
      <span>WhatsApp</span>
    </a>
  );
}

/** "Prefer WhatsApp?" block with message + call-request buttons. */
export function WhatsAppBlock({ className }: { className?: string }) {
  const btn =
    'flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-lg px-5 py-3 font-sans text-base font-bold transition-colors';
  return (
    <div className={cx('rounded-lg border-2 border-[#25D366] bg-white p-6 shadow-md', className)}>
      <h2 className="font-display text-xl font-bold text-brand-black">Prefer WhatsApp?</h2>
      <p className="mt-1 text-sm text-brand-gray-mid">
        Message us or ask for a WhatsApp call on 082 374 1485.
      </p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <a
          {...linkProps('message')}
          aria-label={ARIA}
          className={cx(btn, 'bg-[#25D366] text-[#06291f] hover:bg-[#1ebe5b]')}
        >
          <WhatsAppIcon className="h-6 w-6 text-white" />
          WhatsApp us
        </a>
        <a
          {...linkProps('call_request')}
          aria-label={ARIA_CALL}
          className={cx(btn, 'border-2 border-[#25D366] text-[#075E54] hover:bg-[#25D366]/10')}
        >
          <WhatsAppIcon className="h-6 w-6 text-[#25D366]" />
          Call me on WhatsApp
        </a>
      </div>
    </div>
  );
}
