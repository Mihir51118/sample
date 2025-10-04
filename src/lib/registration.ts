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

export interface EmailData {
  to: string;
  name: string;
  event: string;
  type: string;
}

interface ApiResponse {
  success: boolean;
  data?: any;
  error?: any;
}

export const registerForEvent = async (registration: EventRegistration): Promise<ApiResponse> => {
  try {
    // Save to Supabase
    const { data, error } = await supabase
      .from('event_registrations')
      .insert([registration]);

    if (error) {
      throw error;
    }

    // Send email
    const emailData: EmailData = {
      to: registration.email,
      name: registration.full_name,
      event: registration.event,
      type: registration.interest
    };

    const emailResponse = await fetch('/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(emailData)
    });

    return {
      success: true,
      data: {
        registration: data,
        emailSent: emailResponse.ok
      }
    };
  } catch (error) {
    console.error('Registration failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Registration failed'
    };
  }
};