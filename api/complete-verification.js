import nodemailer from 'nodemailer';
import QRCode from 'qrcode';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.VITE_EMAIL_USER,
    pass: process.env.VITE_EMAIL_PASSWORD,
  },
});

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { token, email, event, name, date, location, ticketType } = req.query;

    // Generate QR code for verified registration
    const qrCodeData = {
      name,
      event,
      date,
      ticketType,
      verified: true,
      timestamp: Date.now()
    };
    
    const qrCodeImage = await QRCode.toDataURL(JSON.stringify(qrCodeData));

    // Send confirmation email with QR code
    await transporter.sendMail({
      from: process.env.VITE_EMAIL_USER,
      to: email,
      subject: `Registration Confirmed: ${event}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #000; color: #fff; border: 2px solid #ff0000;">
          <h1 style="color: #ff0000; text-align: center;">Registration Confirmed!</h1>
          <p>Dear ${name},</p>
          <p>Your email has been verified and your registration for ${event} is now complete!</p>
          
          <div style="background-color: #1a1a1a; padding: 20px; margin: 20px 0; border-radius: 5px;">
            <h2 style="color: #ff0000;">Event Details:</h2>
            <p><strong>Event:</strong> ${event}</p>
            <p><strong>Date:</strong> ${date}</p>
            <p><strong>Location:</strong> ${location}</p>
            <p><strong>Ticket Type:</strong> ${ticketType}</p>
          </div>

          <div style="text-align: center; margin-top: 20px;">
            <h3 style="color: #ff0000;">Your Event QR Code:</h3>
            <p>Present this QR code at the event entrance:</p>
            <img src="${qrCodeImage}" alt="Event QR Code" style="max-width: 200px;" />
          </div>

          <div style="margin-top: 20px; padding: 15px; border: 1px solid #ff0000; border-radius: 5px;">
            <p style="margin: 0; color: #ff0000;"><strong>Important:</strong></p>
            <p style="margin: 10px 0 0 0;">Save this email for your records. You'll need the QR code to check in at the event.</p>
          </div>
        </div>
      `,
    });

    res.status(200).json({ success: true, verified: true });
  } catch (error) {
    console.error('Verification error:', error);
    res.status(500).json({ error: 'Failed to complete verification' });
  }
}