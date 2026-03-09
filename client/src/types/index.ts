// ─── Navigation ──────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  path: string;
}

// ─── Hero Slider ─────────────────────────────────────────────────────────────

export interface Slide {
  id: string;
  /** URL or local path to background image */
  imageUrl: string;
  alt: string;
  heading: string;
  subheading: string;
  ctaLabel?: string;
  ctaPath?: string;
}

// ─── Trust Badges ────────────────────────────────────────────────────────────

export type TrustBadgeIconType = 'shield' | 'nhbrc' | 'clock' | 'target';

export interface TrustBadge {
  id: string;
  icon: TrustBadgeIconType;
  label: string;
  /** Only used when icon === 'nhbrc' — path to NHBRC logo image */
  imageUrl?: string;
}

// ─── Services ────────────────────────────────────────────────────────────────

export type ServiceIconType = 'home' | 'building' | 'hard-hat';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconType;
}

// ─── Reviews ─────────────────────────────────────────────────────────────────

export interface Review {
  id: string;
  author: string;
  content: string;
}

// ─── Gallery ─────────────────────────────────────────────────────────────────

export interface GalleryPhoto {
  id: string;
  url: string;
  thumbnailUrl: string;
  alt: string;
}

export interface GalleryCategory {
  id: string;
  slug: string;
  name: string;
  thumbnailUrl: string;
  photos: GalleryPhoto[];
}

// ─── Team ────────────────────────────────────────────────────────────────────

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  description: string;
}

// ─── Forms ───────────────────────────────────────────────────────────────────

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export type ServiceType =
  | 'home-renovations'
  | 'building-alterations'
  | 'construction-projects'
  | '';

export interface QuoteFormData {
  name: string;
  email: string;
  phone: string;
  serviceType: ServiceType;
  projectDescription: string;
  budget: string;
  timeline: string;
}

export type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

// ─── API ─────────────────────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// ─── Animation ───────────────────────────────────────────────────────────────

export interface ReducedMotionContextValue {
  prefersReducedMotion: boolean;
}
