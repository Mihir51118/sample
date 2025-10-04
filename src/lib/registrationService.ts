import { supabase } from './supabase';

export interface EventRegistration {
  full_name: string;
  email: string;
  phone_code: string;
  phone: string;
  nationality: string;
  interest: string;
  referred_by: string;
  event: string;
}

export const registerEvent = async (registration: EventRegistration) => {
  try {
    // Save to Supabase
    const { data, error } = await supabase
      .from('event_registrations')
      .insert([registration]);

    if (error) throw error;

    // Send verification email
    try {
  const verificationResponse = await fetch('http://localhost:3001/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: registration.email,
          name: registration.full_name,
          event: registration.event,
          date: new Date().toLocaleDateString(),
          location: 'Event Venue',
          ticketType: registration.interest
        }),
      });

      if (!verificationResponse.ok) {
        throw new Error('Failed to send verification email');
      }

      const { verificationToken } = await verificationResponse.json();
      
      // Update registration with verification token
      await supabase
        .from('event_registrations')
        .update({ verification_token: verificationToken, status: 'pending_verification' })
        .eq('email', registration.email)
        .eq('event', registration.event);

    } catch (emailError) {
      console.error('Verification email failed:', emailError);
      throw new Error('Failed to send verification email');
    }

    return { success: true, data };
  } catch (error) {
    console.error('Registration error:', error);
    return { success: false, error };
  }
};