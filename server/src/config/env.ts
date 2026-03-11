import dotenv from 'dotenv';
dotenv.config();

function required(key: string): string {
  const value = process.env[key];
  if (!value) throw new Error(`Missing required environment variable: ${key}`);
  return value;
}

function optional(key: string, fallback: string): string {
  return process.env[key] ?? fallback;
}

export const config = {
  port: parseInt(optional('PORT', '5000'), 10),
  nodeEnv: optional('NODE_ENV', 'development'),
  isProd: optional('NODE_ENV', 'development') === 'production',

  resendApiKey: required('RESEND_API_KEY'),
  emailFrom: optional('EMAIL_FROM', 'Mr Home Repair <info@mrhomerepair.co.za>'),
  contactTo: optional('CONTACT_TO', 'mrhomerepair@absamail.co.za'),

  corsOrigins: optional('CORS_ORIGINS', 'http://localhost:3000').split(',').map((s) => s.trim()),

  rateLimit: {
    windowMs: parseInt(optional('RATE_LIMIT_WINDOW_MS', '900000'), 10),
    max: parseInt(optional('RATE_LIMIT_MAX', '20'), 10),
  },
} as const;
