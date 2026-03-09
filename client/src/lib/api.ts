import type { ApiResponse, ContactFormData, QuoteFormData } from '@/types';

const BASE = import.meta.env.VITE_API_URL ?? '/api';

async function post<T>(endpoint: string, body: unknown): Promise<ApiResponse<T>> {
  const res = await fetch(`${BASE}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = (await res.json()) as ApiResponse<T>;

  if (!res.ok) {
    throw new Error(data.error ?? `HTTP ${res.status}`);
  }

  return data;
}

export const api = {
  submitContact: (form: ContactFormData) =>
    post<null>('/contact', form),

  submitQuote: (form: QuoteFormData) =>
    post<null>('/quote', form),
};
