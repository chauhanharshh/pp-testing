import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const RECIPIENT_EMAIL = 'hello@promopartnersmarketing.com';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      firstName,
      lastName = '',
      email,
      phone = '',
      company = '',
      selectedServices = [],
      selectedBudget = '',
      message = '',
    } = body;

    // Validation
    if (!firstName || !email) {
      return NextResponse.json(
        { error: 'First name and email are required.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address.' },
        { status: 400 }
      );
    }

    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    const servicesText = selectedServices.length > 0 ? selectedServices.join(', ') : 'None selected';
    const budgetText = selectedBudget || 'Not specified';
    const cleanMessage = message.trim() || 'No additional project description provided.';
    const cleanCompany = company.trim() || 'Not specified';
    const cleanPhone = phone.trim() || 'Not specified';
    const submissionTime = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    // HTML Email Template
    const emailHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 620px; margin: 0 auto; background: #ffffff; border: 1px solid #e5e5e5; border-radius: 12px; overflow: hidden; color: #111111;">
        <!-- Header -->
        <div style="background: #0a0a0a; padding: 28px 32px; color: #ffffff;">
          <div style="font-size: 11px; font-family: monospace; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.6); margin-bottom: 6px;">
            New Website Inquiry
          </div>
          <h1 style="font-size: 22px; margin: 0; font-weight: 700; letter-spacing: -0.02em;">
            Project Inquiry from ${fullName}
          </h1>
        </div>

        <div style="padding: 32px;">
          <!-- Client Details Section -->
          <div style="margin-bottom: 28px;">
            <div style="font-size: 11px; font-family: monospace; letter-spacing: 0.1em; text-transform: uppercase; color: #666; margin-bottom: 12px; border-bottom: 1px solid #eee; padding-bottom: 6px;">
              01 / Client Contact Info
            </div>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 8px 0; color: #666; width: 140px;">Name:</td>
                <td style="padding: 8px 0; font-weight: 600; color: #000;">${fullName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666;">Work Email:</td>
                <td style="padding: 8px 0;">
                  <a href="mailto:${email}" style="color: #0066cc; text-decoration: none; font-weight: 600;">${email}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666;">Phone:</td>
                <td style="padding: 8px 0;">
                  ${cleanPhone !== 'Not specified' ? `<a href="tel:${cleanPhone}" style="color: #0066cc; text-decoration: none; font-weight: 600;">${cleanPhone}</a>` : '<span style="color: #999;">Not specified</span>'}
                </td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666;">Company / Brand:</td>
                <td style="padding: 8px 0; color: #000; font-weight: 500;">${cleanCompany}</td>
              </tr>
            </table>
          </div>

          <!-- Project Requirements Section -->
          <div style="margin-bottom: 28px;">
            <div style="font-size: 11px; font-family: monospace; letter-spacing: 0.1em; text-transform: uppercase; color: #666; margin-bottom: 12px; border-bottom: 1px solid #eee; padding-bottom: 6px;">
              02 / Project Details
            </div>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 8px 0; color: #666; width: 140px;">Services Needed:</td>
                <td style="padding: 8px 0; font-weight: 600; color: #0a0a0a;">${servicesText}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666;">Project Budget:</td>
                <td style="padding: 8px 0; font-weight: 600; color: #0a0a0a;">${budgetText}</td>
              </tr>
            </table>
          </div>

          <!-- Message Section -->
          <div style="margin-bottom: 28px;">
            <div style="font-size: 11px; font-family: monospace; letter-spacing: 0.1em; text-transform: uppercase; color: #666; margin-bottom: 10px; border-bottom: 1px solid #eee; padding-bottom: 6px;">
              03 / Project Message
            </div>
            <div style="background: #f7f7f5; padding: 16px 20px; border-radius: 8px; border: 1px solid #e8e8e6; font-size: 14px; line-height: 1.6; color: #222; white-space: pre-wrap;">
              ${cleanMessage}
            </div>
          </div>

          <!-- Footer Metadata -->
          <div style="border-top: 1px solid #eee; padding-top: 16px; font-size: 12px; color: #888; display: flex; justify-content: space-between;">
            <span>Submitted via: PromoPartners Website Contact Form</span>
            <span>Time (IST): ${submissionTime}</span>
          </div>
        </div>
      </div>
    `;

    // Strategy 1: Check for custom SMTP configuration (Hostinger, Google Workspace, Zoho, etc.)
    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 465;
    const smtpSecure = process.env.SMTP_SECURE === 'true' || smtpPort === 465;

    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpSecure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: process.env.FROM_EMAIL || `"PromoPartners Inquiry" <${smtpUser}>`,
        to: RECIPIENT_EMAIL,
        replyTo: email,
        subject: `New Project Inquiry from ${fullName} (${servicesText})`,
        html: emailHtml,
      });

      return NextResponse.json({ success: true, message: 'Inquiry delivered successfully via SMTP.' });
    }

    // Strategy 2: Check for Resend API Key
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || 'inquiries@promopartnersmarketing.com',
          to: [RECIPIENT_EMAIL],
          reply_to: email,
          subject: `New Project Inquiry from ${fullName} (${servicesText})`,
          html: emailHtml,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json({ success: true, message: 'Inquiry delivered successfully via Resend.' });
      }
    }

    // Strategy 3: FormSubmit gateway fallback (delivers directly to hello@promopartnersmarketing.com without needing an SMTP server)
    try {
      const fallbackRes = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Project Inquiry: ${fullName} - ${servicesText}`,
          _replyto: email,
          _template: 'table',
          'Client Name': fullName,
          'Work Email': email,
          'Phone Number': cleanPhone,
          'Company / Brand': cleanCompany,
          'Services Needed': servicesText,
          'Estimated Budget': budgetText,
          'Project Goals & Details': cleanMessage,
          'Submission Time': submissionTime,
        }),
      });

      if (fallbackRes.ok) {
        return NextResponse.json({ success: true, message: 'Inquiry sent directly to hello@promopartnersmarketing.com' });
      }
    } catch (err) {
      console.warn('FormSubmit gateway error, fallback logged:', err);
    }

    // If all fail or running in local development without network
    console.log(`[INQUIRY RECEIVED for ${RECIPIENT_EMAIL}]`, {
      fullName,
      email,
      cleanPhone,
      cleanCompany,
      servicesText,
      budgetText,
      cleanMessage,
    });

    return NextResponse.json({
      success: true,
      message: 'Inquiry received. Configure SMTP in .env.local for production custom SMTP delivery.',
    });
  } catch (error) {
    console.error('Contact form submission error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred while processing your inquiry.' },
      { status: 500 }
    );
  }
}
