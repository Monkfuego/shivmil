const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Nodemailer transporter
const transporter = nodemailer.createTransport({
  service: 'Gmail',
  auth: {
    user: process.env.SENDER_EMAIL,
    pass: process.env.SENDER_PASS,
  },
});

// API route for sending email
app.post('/api/mailsend', async (req, res) => {
  try {
    const { fullName, phoneNumber, address, pinCode, email } = req.body;

    const htmlContentForAdmin = `
      <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #1a1a2e;">
        <div style="max-width: 600px; margin: auto; background: #16213e; padding: 30px; border-radius: 10px; box-shadow: 0px 0px 10px rgba(0,0,0,0.3); border-left: 5px solid #e94560;">
          <h2 style="text-align: center; color: #e94560;">🎬 New Inquiry - Shivshankar Patil Video Editing</h2>
          <hr style="margin: 20px 0; border-color: #e94560;" />
          <table style="width: 100%; font-size: 16px; color: #fff;">
            <tr><td><strong style="color: #e94560;">Full Name:</strong></td><td>${fullName}</td></tr>
            <tr><td><strong style="color: #e94560;">Phone Number:</strong></td><td>${phoneNumber}</td></tr>
            <tr><td><strong style="color: #e94560;">Address:</strong></td><td>${address}</td></tr>
            <tr><td><strong style="color: #e94560;">PIN Code:</strong></td><td>${pinCode}</td></tr>
            <tr><td><strong style="color: #e94560;">Email:</strong></td><td>${email || 'Not Provided'}</td></tr>
          </table>
          <hr style="margin: 20px 0; border-color: #e94560;" />
          <p style="font-size: 12px; text-align: center; color: #999;">Message from Shivshankar Patil - Professional Video Editing Services</p>
        </div>
      </div>
    `;

    const htmlContentForUser = `
      <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #1a1a2e;">
        <div style="max-width: 600px; margin: auto; background: #16213e; padding: 30px; border-radius: 10px; box-shadow: 0px 0px 10px rgba(0,0,0,0.3); text-align: center; border-left: 5px solid #e94560;">
          <h2 style="color: #e94560;">🎬 Thank You for Reaching Out!</h2>
          <p style="margin: 20px 0; color: #fff;">Dear <strong>${fullName}</strong>,<br/> 
          Thank you for your interest in my video editing services. I will review your request and get back to you shortly with project details and pricing!</p>
          <p style="font-size: 12px; color: #888;">Best regards,<br/><strong style="color: #e94560;">Shivshankar Patil</strong><br/>Professional Video Editor</p>
        </div>
      </div>
    `;

    const mailOptions = {
      from: '"Shivshankar Patil" <shivshankar.video@gmail.com>',
      to: "shivushankarpatil1@gmail.com",
      subject: "New Video Editing Inquiry",
      html: htmlContentForAdmin,
    };

    const userMailOptions = {
      from: '"Shivshankar Patil - Video Editing" <shivshankar.video@gmail.com>',
      to: email,
      subject: "We Received Your Video Editing Request 🎬",
      html: htmlContentForUser,
    };

    await transporter.sendMail(mailOptions);
    if (email) {
      await transporter.sendMail(userMailOptions);
    }

    res.status(200).json({ message: "Emails sent successfully 🎬" });
  } catch (error) {
    console.error('❌ Error sending email:', error);
    res.status(500).json({ message: "Failed to send emails" });
  }
});

app.get('/', (req, res) => {
  res.send('Shivshankar Patil - Video Editing Services 🎬');
});

module.exports = app;


