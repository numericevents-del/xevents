import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export function createXEventsClient(url?: string, anonKey?: string): SupabaseClient | null {
  const supabaseUrl = url || (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_SUPABASE_URL;
  const supabaseKey = anonKey || (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey || supabaseUrl.includes('your-project')) {
    return null;
  }
  return createClient(supabaseUrl, supabaseKey);
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function computePlatformMargin(clientBilling: number, workerPayout: number): number {
  return Math.max(0, clientBilling - workerPayout);
}
