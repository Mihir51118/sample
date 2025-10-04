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

export async function sendRegistrationConfirmation(registration: EventRegistration) {
  // Call backend API to send email
  const response = await fetch('/api/send-email', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(registration),
  });
  return response.json();
}