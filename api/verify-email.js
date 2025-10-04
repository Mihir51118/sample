import { createHash } from 'crypto';
import nodemailer from 'nodemailer';
import QRCode from 'qrcode';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.VITE_EMAIL_USER,
    pass: process.env.VITE_EMAIL_PASSWORD,
  },
});

// Generate verification token
function generateToken(email) {
  const hash = createHash('sha256');
  const timestamp = Date.now();
  return hash.update(`${email}-${timestamp}-${process.env.VITE_EMAIL_SECRET}`).digest('hex');
}

// Generate QR code for the event
async function generateQRCode(data) {
  try {
    return await QRCode.toDataURL(JSON.stringify(data));
  } catch (err) {
    console.error('QR Code generation error:', err);
    return null;
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { email, name, event, date, location, ticketType } = req.body;
    const verificationToken = generateToken(email);
    
    // Generate QR code
    const qrCodeData = {
      name,
      event,
      date,
      ticketType,
      verificationToken: verificationToken.substring(0, 8) // Short version for QR
    };
    
    const qrCodeImage = await generateQRCode(qrCodeData);

    // Send verification email
    await transporter.sendMail({
      from: process.env.VITE_EMAIL_USER,
      to: email,
      subject: `Verify Your Registration for ${event}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #000; color: #fff; border: 2px solid #ff0000;">
          <h1 style="color: #ff0000; text-align: center;">Verify Your Registration</h1>
          <p>Dear ${name},</p>
          <p>Please verify your email to complete your registration for ${event}.</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.VITE_APP_URL}/verify?token=${verificationToken}" 
               style="background-color: #ff0000; color: #fff; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-weight: bold;">
              Verify Email
            </a>
          </div>
          <div style="background-color: #1a1a1a; padding: 20px; margin: 20px 0; border-radius: 5px;">
            <h2 style="color: #ff0000;">Event Details:</h2>
            <p><strong>Event:</strong> ${event}</p>
            <p><strong>Date:</strong> ${date}</p>
            <p><strong>Location:</strong> ${location}</p>
            <p><strong>Ticket Type:</strong> ${ticketType}</p>
          </div>
          <p>This verification link will expire in 24 hours.</p>
        </div>
      `,
    });

    // Send notification to admin
    await transporter.sendMail({
      from: process.env.VITE_EMAIL_USER,
      to: process.env.VITE_ADMIN_EMAIL,
      subject: `New Registration Pending Verification: ${event}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #000; color: #fff; border: 2px solid #ff0000;">
          <h1 style="color: #ff0000; text-align: center;">New Registration Pending</h1>
          <div style="background-color: #1a1a1a; padding: 20px; margin: 20px 0; border-radius: 5px;">
            <h2 style="color: #ff0000;">Registration Details:</h2>
            <p><strong>Status:</strong> Pending Verification</p>
            <p><strong>Event:</strong> ${event}</p>
            <p><strong>Attendee:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Date:</strong> ${date}</p>
            <p><strong>Location:</strong> ${location}</p>
            <p><strong>Ticket Type:</strong> ${ticketType}</p>
          </div>
          ${qrCodeImage ? `<div style="text-align: center; margin-top: 20px;">
            <h3 style="color: #ff0000;">Attendee QR Code:</h3>
            <img src="${qrCodeImage}" alt="Event QR Code" style="max-width: 200px;" />
          </div>` : ''}
        </div>
      `,
    });

    res.status(200).json({ 
      success: true, 
      message: 'Verification email sent',
      verificationToken 
    });
  } catch (error) {
    console.error('Email error:', error);
    res.status(500).json({ error: 'Failed to send verification email' });
  }
}