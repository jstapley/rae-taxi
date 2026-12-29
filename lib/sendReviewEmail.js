import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const REVIEW_LINK = 'https://g.page/r/CVcx1pv8sV1yEBM/review';
const DELAY_MS = 15 * 60 * 1000; // 15 minutes

/**
 * Schedules a Google review request email 45 minutes after a booking is completed.
 * @param {{ name: string, email: string }} customer
 */
export async function sendReviewEmail({ name, email }) {
  if (!email) return;

  const scheduledAt = new Date(Date.now() + DELAY_MS).toISOString();

  await resend.emails.send({
    from: 'Peridot Transportation Services <bookings@peridottransportationservices.com>',
    to: email,
    bcc: 'rae.js.peters@gmail.com',
    subject: 'Thank you for choosing Peridot!',
    scheduledAt,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#111;">
        <div style="background:linear-gradient(135deg,#14532D,#166534);padding:32px 24px;text-align:center;border-radius:12px 12px 0 0;">
          <h1 style="color:white;margin:0;font-size:24px;">Thank You, ${name}!</h1>
        </div>
        <div style="padding:32px 24px;background:#fff;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 12px 12px;">
          <p style="font-size:16px;color:#374151;line-height:1.6;">
            We're so glad we could be part of your Antigua experience. It was a genuine pleasure serving you.
          </p>
          <p style="font-size:16px;color:#374151;line-height:1.6;">
            If you enjoyed your time with us, we'd love it if you could spare a moment to leave us a Google review.
            It means the world to a small local business like ours and helps other visitors find us.
          </p>
          <div style="text-align:center;margin:32px 0;">
            <a
              href="${REVIEW_LINK}"
              style="background:#CA8A04;color:#fff;text-decoration:none;font-weight:bold;padding:14px 36px;border-radius:10px;font-size:16px;display:inline-block;"
            >
              &#9733; Leave a Google Review
            </a>
          </div>
          <p style="font-size:14px;color:#6b7280;line-height:1.6;">
            Thank you again for choosing Peridot. We hope to see you on your next visit to Antigua!
          </p>
          <p style="font-size:14px;color:#374151;margin-bottom:0;">— Raymond &amp; the Peridot team</p>
        </div>
        <p style="font-size:11px;color:#9ca3af;text-align:center;margin-top:16px;">
          Peridot Transportation Services &bull; Antigua &amp; Barbuda
        </p>
      </div>
    `,
  });
}
