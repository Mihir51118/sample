// Simple Express backend for email registration

import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

app.post('/api/send-email', async (req, res) => {
  try {
    const { email, name, event, date, location, ticketType } = req.body;
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.VITE_EMAIL_USER,
        pass: process.env.VITE_EMAIL_PASSWORD,
      },
    });
    await transporter.sendMail({
      from: process.env.VITE_EMAIL_USER,
      to: email,
      subject: `Registration Confirmed: ${event}`,
      html: `<div style="font-family: Arial; color: #fff; background: #000; padding: 20px;">
        <h1 style="color: #ff0000;">Registration Confirmed!</h1>
        <p>Dear ${name},</p>
        <p>Thank you for registering for ${event}.</p>
        <div><strong>Date:</strong> ${date}</div>
        <div><strong>Location:</strong> ${location}</div>
        <div><strong>Ticket Type:</strong> ${ticketType}</div>
      </div>`
    });
    res.json({ success: true });
  } catch (error) {
    console.error('Email error:', error);
    res.status(500).json({ error: 'Failed to send email' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
