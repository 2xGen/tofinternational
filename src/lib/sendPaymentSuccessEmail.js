const APP_REGISTER_URL = 'https://tofsports.app/register';

export async function sendPaymentSuccessEmail({ name, email }) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = String(email || '').trim();
  const coachName = String(name || '').trim() || 'coach';

  if (!apiKey || !to) {
    return { sent: false, reason: 'missing_config_or_email' };
  }

  const registerUrl = `${APP_REGISTER_URL}?email=${encodeURIComponent(to)}`;
  const fromEmail = process.env.RESEND_FROM_EMAIL || 'TOF Sports <info@tofsports.nl>';
  const { Resend } = await import('resend');
  const resend = new Resend(apiKey);

  const { data, error } = await resend.emails.send({
    from: fromEmail,
    to,
    replyTo: 'info@tofsports.nl',
    subject: 'Payment received — create your TOF Coach account',
    text: [
      `Hi ${coachName},`,
      '',
      'Thank you. Your TOF Coach payment was successful.',
      'Your yearly subscription of $120 is confirmed.',
      '',
      'Create your TOF app account with the same email address you paid with:',
      to,
      '',
      registerUrl,
      '',
      'We use that email to match your payment and activate your license.',
      '',
      'If you have questions, reply to this email or contact info@tofsports.nl.',
      '',
      'TOF Sports International',
    ].join('\n'),
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1E1446;max-width:560px">
        <p>Hi ${coachName},</p>
        <p>Thank you. Your <strong>TOF Coach</strong> payment was successful. Your yearly subscription of <strong>$120</strong> is confirmed.</p>
        <p>Create your TOF app account with the same email address you paid with:</p>
        <p><strong>${to}</strong></p>
        <p>
          <a href="${registerUrl}" style="display:inline-block;background:#F5C518;color:#1E1446;text-decoration:none;font-weight:700;padding:12px 20px;border-radius:999px">
            Create your TOF app account
          </a>
        </p>
        <p>We use that email to match your payment and activate your license.</p>
        <p>If you have questions, reply to this email or contact <a href="mailto:info@tofsports.nl">info@tofsports.nl</a>.</p>
        <p>TOF Sports International</p>
      </div>
    `,
  });

  if (error) {
    console.error('Payment success email error:', error);
    return { sent: false, reason: error.message || 'send_failed' };
  }

  return { sent: true, id: data?.id || '' };
}
