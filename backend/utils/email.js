const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: process.env.EMAIL_PORT === '465',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

// Email templates
const emailTemplates = {
  'contact-notification': (context) => ({
    subject: context.subject,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #667eea;">New Contact Form Submission</h2>
        <p><strong>From:</strong> ${context.fullName}</p>
        <p><strong>Email:</strong> ${context.contact.email}</p>
        <p><strong>Company:</strong> ${context.contact.company || 'Not specified'}</p>
        <p><strong>Service Interest:</strong> ${context.service}</p>
        <p><strong>Budget:</strong> ${context.budget}</p>
        <p><strong>Message:</strong></p>
        <div style="background: #f8f9fa; padding: 15px; border-radius: 5px; margin: 10px 0;">
          ${context.contact.message}
        </div>
        <p><strong>Newsletter Subscription:</strong> ${context.contact.newsletter ? 'Yes' : 'No'}</p>
        <hr>
        <p style="color: #666; font-size: 12px;">
          Submitted on: ${new Date().toLocaleString()}<br>
          IP Address: ${context.contact.ipAddress || 'Not available'}
        </p>
      </div>
    `
  }),
  
  'contact-confirmation': (context) => ({
    subject: context.subject,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #667eea;">Thank you for contacting TechCorp!</h2>
        <p>Dear ${context.firstName},</p>
        <p>Thank you for reaching out to us. We have received your message and will get back to you within 24 hours.</p>
        <p>Here's a summary of your submission:</p>
        <ul>
          <li><strong>Name:</strong> ${context.fullName}</li>
          <li><strong>Company:</strong> ${context.company}</li>
        </ul>
        <p>In the meantime, feel free to explore our services and case studies on our website.</p>
        <p>Best regards,<br>The TechCorp Team</p>
        <hr>
        <p style="color: #666; font-size: 12px;">
          This is an automated response. Please do not reply to this email.
        </p>
      </div>
    `
  })
};

// Send email function
const sendEmail = async (emailData) => {
  try {
    const transporter = createTransporter();
    
    // Get template if specified
    let emailContent = emailData;
    if (emailData.template && emailTemplates[emailData.template]) {
      const template = emailTemplates[emailData.template](emailData.context);
      emailContent = {
        ...emailData,
        subject: template.subject,
        html: template.html
      };
    }

    const mailOptions = {
      from: `"TechCorp" <${process.env.EMAIL_USER}>`,
      to: emailContent.to,
      subject: emailContent.subject,
      html: emailContent.html,
      text: emailContent.text || emailContent.html.replace(/<[^>]*>/g, '')
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', info.messageId);
    return info;

  } catch (error) {
    console.error('Email sending failed:', error);
    throw error;
  }
};

module.exports = sendEmail;
