import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.VITE_EMAIL_USER,
    pass: process.env.VITE_EMAIL_PASSWORD,
  },
});

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { email, name, event, date, location, ticketType } = req.body;

    // Send email to user
    await transporter.sendMail({
      from: process.env.VITE_EMAIL_USER,
      to: email,
      subject: `Registration Confirmed: ${event}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #000; color: #fff; border: 2px solid #ff0000;">
          <h1 style="color: #ff0000; text-align: center;">Registration Confirmed!</h1>
          <p>Dear ${name},</p>
          <p>Thank you for registering for ${event}. We're excited to have you join us!</p>
          <div style="background-color: #1a1a1a; padding: 20px; margin: 20px 0; border-radius: 5px;">
            <h2 style="color: #ff0000;">Event Details:</h2>
            <p><strong>Event:</strong> ${event}</p>
            <p><strong>Date:</strong> ${date}</p>
            <p><strong>Location:</strong> ${location}</p>
            <p><strong>Ticket Type:</strong> ${ticketType}</p>
          </div>
          <p>Please save this email for your records. If you have any questions, feel free to contact us.</p>
        </div>
      `,
    });

    // Send notification to admin
    await transporter.sendMail({
      from: process.env.VITE_EMAIL_USER,
      to: process.env.VITE_ADMIN_EMAIL,
      subject: `New Registration: ${event}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #000; color: #fff; border: 2px solid #ff0000;">
          <h1 style="color: #ff0000; text-align: center;">New Event Registration</h1>
          <div style="background-color: #1a1a1a; padding: 20px; margin: 20px 0; border-radius: 5px;">
            <h2 style="color: #ff0000;">Registration Details:</h2>
            <p><strong>Event:</strong> ${event}</p>
            <p><strong>Attendee:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Date:</strong> ${date}</p>
            <p><strong>Location:</strong> ${location}</p>
            <p><strong>Ticket Type:</strong> ${ticketType}</p>
          </div>
        </div>
      `,
    });

    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Email error:', error);
    res.status(500).json({ error: 'Failed to send email' });
  }
}