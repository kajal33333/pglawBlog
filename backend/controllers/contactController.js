const Contact = require('../models/Contact');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

exports.sendContact = async (req, res) => {
  try {
    const { name, email, subject, message, phone, hp } =
      req.body || {};

    // Honeypot spam protection
    if (typeof hp === 'string' && hp.trim()) {
      return res.status(400).json({ message: 'Spam detected' });
    }

    const cleanName = typeof name === 'string' ? name.trim() : '';
    const cleanEmail = typeof email === 'string' ? email.trim() : '';
    const cleanSubject = typeof subject === 'string' ? subject.trim() : '';
    const cleanMessage = typeof message === 'string' ? message.trim() : '';
    const cleanPhone = typeof phone === 'string' ? phone.trim() : '';

    const errors = {};

    if (cleanName.length < 5 || cleanName.length > 150) {
      errors.name = 'Name must contain 5 to 150 characters';
    }

    if (!EMAIL_REGEX.test(cleanEmail) || cleanEmail.length > 254) {
      errors.email = 'Please enter a valid email';
    }

    if (cleanSubject.length < 5 || cleanSubject.length > 200) {
      errors.subject = 'Subject must contain 5 to 200 characters';
    }

    if (cleanMessage.length < 10) {
      errors.message = 'Message must contain at least 10 characters';
    }

    const phoneDigits = cleanPhone.replace(/\D/g, '');

    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      errors.phone = 'Please enter a valid phone number';
    }

    if (Object.keys(errors).length) {
      return res.status(422).json({
        message: 'Validation failed',
        errors,
      });
    }

    // Save enquiry first
    const contact = await Contact.create({
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
      phone: cleanPhone,
      emailStatus: 'pending',
    });

    const apiKey = process.env.BREVO_API_KEY;
    const senderEmail = process.env.BREVO_SENDER_EMAIL;
    const senderName = process.env.BREVO_SENDER_NAME || 'Website Contact';
    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL;

    // Send email only when credentials are configured
    if (!apiKey || !senderEmail || !receiverEmail) {
      console.error('Brevo environment variables are missing');
      return res.status(503).json({
        message: 'Enquiry saved, but email service is not configured',
        id: contact.id,
      });
    }

    const emailPayload = {
      sender: {
        name: senderName,
        email: senderEmail,
      },
      to: [{ email: receiverEmail }],
      replyTo: {
        email: cleanEmail,
        name: cleanName,
      },
      subject: cleanSubject,
      htmlContent: `
        <h2>New Contact Enquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(cleanPhone)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(cleanSubject)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(cleanMessage).replace(/\n/g, '<br>')}</p>
      `,
      textContent:
        `Name: ${cleanName}\nEmail: ${cleanEmail}\nPhone: ${cleanPhone}\nSubject: ${cleanSubject}\nMessage: ${cleanMessage}`,
    };

    try {
      const response = await fetch(
        'https://api.brevo.com/v3/smtp/email',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'api-key': apiKey,
          },
          body: JSON.stringify(emailPayload),
        }
      );

      if (!response.ok) {
        const providerError = await response.text();
        console.error('Brevo error:', response.status, providerError);

        await contact.update({ emailStatus: 'failed' });

        return res.status(502).json({
          message: 'Enquiry saved, but email could not be sent',
          id: contact.id,
        });
      }

      await contact.update({ emailStatus: 'sent' });

      return res.status(201).json({
        message: 'Message submitted successfully',
        id: contact.id,
      });
    } catch (emailError) {
      console.error('Email sending error:', emailError);

      await contact.update({ emailStatus: 'failed' });

      return res.status(502).json({
        message: 'Enquiry saved, but email sending failed',
        id: contact.id,
      });
    }
  } catch (error) {
    console.error('Contact controller error:', error);

    return res.status(500).json({
      message: 'Something went wrong while submitting your enquiry',
    });
  }
};