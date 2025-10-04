import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface EventRegistration {
  id?: string;
  full_name: string;
  email: string;
  phone_code: string;
  phone: string;
  nationality: string;
  interest: string;
  referred_by: string;
  event: string;
  status?: string;
  notes?: string;
  created_at?: string;
  updated_at?: string;
}

import { sendRegistrationConfirmation } from './emailService';

export const submitRegistration = async (registration: EventRegistration) => {
  const { data, error } = await supabase
    .from('event_registrations')
    .insert([registration]);

  if (error) throw error;

  // Send confirmation emails
  try {
    await sendRegistrationConfirmation(registration);
  } catch (emailError) {
    console.error('Error sending confirmation email:', emailError);
    // Don't throw here - we still want to complete registration even if email fails
  }

  return data;
};
