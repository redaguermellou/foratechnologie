// Netlify Function: /.netlify/functions/submit-lead
// Handles sprint intake submissions with IP rate-limiting, Turnstile verification,
// strict input validation, and environment-configured forwarding.

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map();

function getClientIp(event) {
  return (
    event.headers['x-nf-client-connection-ip'] ||
    (event.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
    'unknown'
  );
}

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function cleanString(val, maxLen) {
  if (typeof val !== 'string') return '';
  return val.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen);
}

export async function handler(event) {
  const headers = {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store'
  };

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  const clientIp = getClientIp(event);
  if (isRateLimited(clientIp)) {
    return {
      statusCode: 429,
      headers,
      body: JSON.stringify({ error: 'Too many requests. Please wait a few minutes and try again.' })
    };
  }

  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: 'Invalid JSON payload' })
    };
  }

  // Honeypot check: silently succeed without forwarding if triggered
  if (cleanString(body._hp_security_check, 100) !== '') {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ ok: true, id: 'FORA-VERIFIED' })
    };
  }

  // Cloudflare Turnstile verification (when TURNSTILE_SECRET_KEY is configured)
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const token = cleanString(body.turnstileToken, 2048);
    if (!token) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Security verification (Turnstile) is required.' })
      };
    }

    const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret: turnstileSecret,
        response: token,
        remoteip: clientIp
      })
    });
    const verifyData = await verifyRes.json();
    if (!verifyData.success) {
      return {
        statusCode: 403,
        headers,
        body: JSON.stringify({ error: 'Security verification failed. Please retry.' })
      };
    }
  }

  // Validate and length-limit fields
  const email = cleanString(body.email, 254);
  const company = cleanString(body.company, 150);
  const plan = cleanString(body.plan, 120) || 'The Deal-Closer Sprint';
  const clouds = cleanString(body.clouds, 100) || 'Not specified';
  const fileName = cleanString(body.fileName, 120) || 'None attached';
  const leadId = cleanString(body.id, 48) || `FORA-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: 'Please provide a valid work email address.' })
    };
  }

  if (company.length < 2) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: 'Please provide your company and role.' })
    };
  }

  const forwardUrl = process.env.LEAD_FORWARD_URL;
  const resendApiKey = process.env.RESEND_API_KEY;
  const leadToEmail = process.env.LEAD_TO_EMAIL;
  const leadFromEmail = process.env.LEAD_FROM_EMAIL || 'Fora Technologie <onboarding@resend.dev>';

  try {
    if (resendApiKey && leadToEmail) {
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: leadFromEmail,
          to: [leadToEmail],
          reply_to: email,
          subject: `[Fora Sprint Request #${leadId}] ${company}`,
          text: [
            `New 72-Hour Sprint Request (#${leadId})`,
            `Work Email: ${email}`,
            `Company & Role: ${company}`,
            `Selected Plan: ${plan}`,
            `Cloud Stack: ${clouds}`,
            `Questionnaire File: ${fileName}`,
            `Submitted At: ${new Date().toISOString()}`
          ].join('\n')
        })
      });
      if (!emailRes.ok) {
        throw new Error(`Resend API error: ${emailRes.status}`);
      }
    } else if (forwardUrl) {
      const fwdRes = await fetch(forwardUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          _subject: `[Fora Sprint Request #${leadId}] ${company}`,
          _replyto: email,
          id: leadId,
          email,
          company,
          plan,
          clouds,
          fileName,
          submittedAt: new Date().toISOString()
        })
      });
      if (!fwdRes.ok) {
        throw new Error(`Forwarding endpoint error: ${fwdRes.status}`);
      }
    } else {
      return {
        statusCode: 503,
        headers,
        body: JSON.stringify({
          error: 'Server-side inbox forwarding is not configured yet. Please use the direct email option.'
        })
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ ok: true, id: leadId })
    };
  } catch (err) {
    console.error('Lead forwarding error:', err);
    return {
      statusCode: 502,
      headers,
      body: JSON.stringify({ error: 'Unable to dispatch request right now. Please use the direct email option.' })
    };
  }
}
