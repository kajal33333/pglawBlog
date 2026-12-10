
const db = require('../models');

const escapeHtml = (value = '') =>
  String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };

    return entities[char];
  });

exports.sendNewsletter = async (req, res) => {
  let savedNewsletter;

  try {
    const { firstName, lastName, email, subscribe, consent } =
      req.body;

    if (
      typeof firstName !== 'string' ||
      typeof lastName !== 'string' ||
      typeof email !== 'string' ||
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      consent !== true
    ) {
      return res.status(400).json({
        message: 'Please fill all required fields and accept consent.',
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return res.status(400).json({
        message: 'Please enter a valid email address.',
      });
    }

    if (!db.Newsletter) {
      throw new Error(
        'Newsletter model is not registered in models/index.js'
      );
    }

    // 1. Save subscriber details in MySQL.
    savedNewsletter = await db.Newsletter.create({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: normalizedEmail,
      subscribe: subscribe === true,
      consent: true,
    });

    // 2. Check Brevo configuration.
    const apiKey = process.env.BREVO_API_KEY;
    const senderEmail = process.env.BREVO_SENDER_EMAIL;
    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL;

    if (!apiKey || !senderEmail || !receiverEmail) {
      console.error('Newsletter email configuration is incomplete.');

      return res.status(500).json({
        message: 'Subscriber saved, but email configuration is incomplete.',
        id: savedNewsletter.id,
      });
    }

    const safeFirstName = escapeHtml(firstName.trim());
    const safeLastName = escapeHtml(lastName.trim());
    const safeEmail = escapeHtml(normalizedEmail);

    const emailPayload = {
      sender: {
        name: process.env.BREVO_SENDER_NAME || 'Pugdundee Safaris',
        email: senderEmail,
      },

      to: [
        {
          email: receiverEmail,
        },
      ],

      replyTo: {
        email: normalizedEmail,
        name: `${firstName.trim()} ${lastName.trim()}`,
      },

      subject: 'New Newsletter Subscription Form Submission',

      htmlContent: `
        <div style="font-family:Arial,sans-serif;color:#333;line-height:1.7">
          <h2 style="color:#a78700">New Newsletter Form Submission</h2>
          <p>A visitor submitted the newsletter form on your website.</p>

          <table cellpadding="8" cellspacing="0"
            style="border-collapse:collapse;width:100%;max-width:600px">
            <tr>
              <td><strong>First Name</strong></td>
              <td>${safeFirstName}</td>
            </tr>
            <tr>
              <td><strong>Last Name</strong></td>
              <td>${safeLastName}</td>
            </tr>
            <tr>
              <td><strong>Email Address</strong></td>
              <td>${safeEmail}</td>
            </tr>
            <tr>
              <td><strong>Newsletter Signup</strong></td>
              <td>${subscribe === true ? 'Yes' : 'No'}</td>
            </tr>
            <tr>
              <td><strong>Consent</strong></td>
              <td>Yes</td>
            </tr>
            <tr>
              <td><strong>Subscriber Record ID</strong></td>
              <td>${savedNewsletter.id}</td>
            </tr>
          </table>
        </div>
      `,
    };

    // 3. Send notification using the existing Brevo API key.
    const brevoResponse = await fetch(
      'https://api.brevo.com/v3/smtp/email',
      {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'api-key': apiKey,
          'content-type': 'application/json',
        },
        body: JSON.stringify(emailPayload),
        signal: AbortSignal.timeout(15000),
      }
    );

    if (!brevoResponse.ok) {
      const details = await brevoResponse.text();

      console.error(
        'Brevo newsletter error:',
        brevoResponse.status,
        details
      );

      return res.status(502).json({
        message: 'Subscriber saved, but notification email could not be sent.',
        id: savedNewsletter.id,
      });
    }

    return res.status(201).json({
      message: 'Newsletter subscription submitted successfully.',
      id: savedNewsletter.id,
    });
  } catch (error) {
    console.error('Newsletter controller error:', error);

    if (savedNewsletter) {
      return res.status(500).json({
        message: 'Subscriber was saved, but processing failed.',
        id: savedNewsletter.id,
      });
    }

    return res.status(500).json({
      message: 'Unable to save newsletter submission.',
    });
  }
};
