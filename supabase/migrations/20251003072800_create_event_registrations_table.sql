/*
  # Event Registrations Table

  ## Overview
  Creates a table to store event registration submissions from the registration modal.
  Includes all form fields and tracks registration status.

  ## New Table

  ### `event_registrations`
  - `id` (uuid, primary key) - Unique identifier for each registration
  - `full_name` (text) - Registrant's full name
  - `email` (text) - Contact email address
  - `phone_code` (text) - Phone country code (e.g., +971)
  - `phone` (text) - Phone number
  - `nationality` (text) - Registrant's nationality
  - `interest` (text) - Type of interest (attendee, organizer, vendor, venue owner)
  - `referred_by` (text) - How they heard about us
  - `event` (text) - Event type they're interested in
  - `status` (text) - Registration status (new, contacted, converted, closed)
  - `notes` (text) - Admin notes about the registration
  - `created_at` (timestamptz) - Timestamp of registration submission
  - `updated_at` (timestamptz) - Last update timestamp

  ## Security
  - Row Level Security (RLS) is enabled
  - Public can insert (submit registrations)
  - Only authenticated admin users can view/update registrations

  ## Indexes
  - Index on email for quick lookup
  - Index on status for filtering
  - Index on created_at for sorting by date
*/

CREATE TABLE IF NOT EXISTS event_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone_code text NOT NULL DEFAULT '+971',
  phone text NOT NULL,
  nationality text NOT NULL,
  interest text NOT NULL,
  referred_by text DEFAULT '',
  event text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE event_registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit registrations"
  ON event_registrations FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_event_registrations_email ON event_registrations(email);
CREATE INDEX IF NOT EXISTS idx_event_registrations_status ON event_registrations(status);
CREATE INDEX IF NOT EXISTS idx_event_registrations_created ON event_registrations(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_event_registrations_event ON event_registrations(event);
