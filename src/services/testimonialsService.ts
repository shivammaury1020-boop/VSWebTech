import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import type { TestimonialItem } from '@/types';

interface SupabaseTestimonialRow {
  id: string;
  client_name: string;
  business_name: string;
  review: string;
  rating: number;
  approved: boolean;
}

/**
 * Returns only verified, client-authorized testimonials from Supabase (`approved = true`).
 * Returns an empty array when none are configured so fake reviews are never published.
 */
export async function fetchApprovedTestimonials(): Promise<TestimonialItem[]> {
  const supabase = getSupabaseClient();
  if (!isSupabaseConfigured || !supabase) {
    return [];
  }

  try {
    const { data, error } = await supabase
      .from('testimonials')
      .select('id, client_name, business_name, review, rating, approved')
      .eq('approved', true)
      .order('created_at', { ascending: false })
      .limit(3);

    if (error || !data || data.length === 0) {
      return [];
    }

    return (data as SupabaseTestimonialRow[]).map((row) => ({
      id: row.id,
      clientName: row.client_name,
      businessName: row.business_name,
      projectCategory: 'Verified Client',
      review: row.review,
      rating: row.rating,
      approved: row.approved,
    }));
  } catch {
    return [];
  }
}
