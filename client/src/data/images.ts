/**
 * Centralised image configuration.
 *
 * All Google Drive file IDs extracted from the PDF spec.
 * URLs use the lh3.googleusercontent.com proxy for public Drive files.
 *
 * FOR PRODUCTION: Download each image and replace the URL with a local
 * path (e.g. '/images/logo.png') served from /client/public/images/.
 */
import { driveUrl } from '@/lib/utils';

export const IMAGES = {
  // ── Brand ──────────────────────────────────────────────────────────────────
  logo: '/images/logo.jpg',
  nhbrcLogo: driveUrl('1b4a4HcGQtFw5ENrkxFGPAHzlJL2l1ukq'),

  // ── Our Services page slider ───────────────────────────────────────────────
  services: [
    driveUrl('19sxB-Q3pDcAedtrrRTpj2eN8nIy_s18z'),
    driveUrl('13gKwEmVv1qxWraatfJYvCJ-AfMT4dH_l'),
    driveUrl('177-HJfNMcH9Z3kdoVPcoQhhUI5iJmyeM'),
    driveUrl('1qDrQ5OT6y81GX8bUlKvEfhEXW8lSWpfL'),
    driveUrl('1nXVEN5Mztte5uIwzMlcDqU5yolG8YhYz'),
  ],

  // ── Gallery category thumbnails ────────────────────────────────────────────
  galleryThumbs: {
    bathroom: driveUrl('1m-svMDUSElv2JPqG6vR-8k8Q1C864o_q'),
    exterior: driveUrl('1cCYEM0ozW6zEcBmYiwyA67y71P7UmEvE'),
    interior: driveUrl('1PTfu5BZ7x7bSNAJvtbPVaJn_7IiL4YPy'),
    kitchen: driveUrl('1zSy7Rt8E6PTej6sW5YzM7w4dq1P_1str'),
    entertainment: driveUrl('14beEtscb0xnp1i9uYhvG7m8iPY5__1b5'),
  },

  // ── About Us ──────────────────────────────────────────────────────────────
  aboutExperience: driveUrl('1pCV7NHJBK96yUnannKP0fSnEawmp4A4J'),
  aboutHistory: driveUrl('1apLDyGWBG7XznsmbJannSeoB0QqNJLCH'),

  // ── Team members ──────────────────────────────────────────────────────────
  team: {
    clifford: driveUrl('1EEpTGtdjiEbEdXMtN4HChwQDh-2uc4da'),
    solly: driveUrl('1frlDM5s2TM0hRffujy_TZg8axkwBAiba'),
    glynis: driveUrl('1-rb1vm6TL5_V-s9Cn4BpkkJTZv8vpZBj'),
  },

  // ── Contact page ──────────────────────────────────────────────────────────
  contactHero: driveUrl('1c08STPCwTIcZ2jfxX1l5K9K6gmNpOHj4'),
} as const;
