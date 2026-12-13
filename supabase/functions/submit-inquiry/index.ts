import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';

interface InquiryPayload {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  industry: string;
  budget: string;
  timeline: string;
  projectDescription: string;
  consent: boolean;
  websiteHoneypot?: string;
  source?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitize(value: unknown): string {
  return String(value ?? '').replace(/[<>]/g, '').trim();
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getCorsHeaders(): Record<string, string> {
  const allowedOrigin = Deno.env.get('ALLOWED_ORIGIN') || '*';
  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json',
  };
}

Deno.serve(async (req: Request) => {
  const corsHeaders = getCorsHeaders();

  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: corsHeaders,
    });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

  if (!supabaseUrl || !serviceRoleKey) {
    return new Response(
      JSON.stringify({ error: 'Server database configuration is incomplete.' }),
      { status: 500, headers: corsHeaders },
    );
  }

  let body: InquiryPayload;
  try {
    body = (await req.json()) as InquiryPayload;
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON request body.' }), {
      status: 400,
      headers: corsHeaders,
    });
  }

  // Honeypot spam filter
  if (body.websiteHoneypot && String(body.websiteHoneypot).trim().length > 0) {
    return new Response(JSON.stringify({ success: true, emailSent: false }), {
      status: 200,
      headers: corsHeaders,
    });
  }

  const fullName = sanitize(body.fullName);
  const businessName = sanitize(body.businessName);
  const email = sanitize(body.email).toLowerCase();
  const phone = sanitize(body.phone);
  const phoneDigits = phone.replace(/\D/g, '');
  const service = sanitize(body.service);
  const industry = sanitize(body.industry);
  const budget = sanitize(body.budget);
  const timeline = sanitize(body.timeline);
  const projectDescription = sanitize(body.projectDescription);
  const consent = Boolean(body.consent);
  const source = sanitize(body.source) || 'website-contact-form';

  if (
    fullName.length < 2 ||
    businessName.length < 2 ||
    !EMAIL_REGEX.test(email) ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15 ||
    service.length < 2 ||
    industry.length < 2 ||
    budget.length < 2 ||
    timeline.length < 2 ||
    projectDescription.length < 15 ||
    !consent
  ) {
    return new Response(
      JSON.stringify({ error: 'Please complete all required inquiry fields accurately.' }),
      { status: 400, headers: corsHeaders },
    );
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // Rate limit check: prevent duplicate rapid submissions from the same email within 60 seconds.
  const oneMinuteAgo = new Date(Date.now() - 60_000).toISOString();
  const { data: recentRows } = await supabase
    .from('inquiries')
    .select('id')
    .eq('email', email)
    .gte('created_at', oneMinuteAgo)
    .limit(1);

  if (recentRows && recentRows.length > 0) {
    return new Response(
      JSON.stringify({
        error: 'An inquiry from this email was just submitted. Please wait a minute before trying again.',
      }),
      { status: 429, headers: corsHeaders },
    );
  }

  // Persist inquiry first so it is never lost if email delivery fails.
  const { data: inserted, error: insertError } = await supabase
    .from('inquiries')
    .insert({
      full_name: fullName,
      business_name: businessName,
      email,
      phone,
      service,
      industry,
      budget,
      timeline,
      project_description: projectDescription,
      consent,
      status: 'new',
      source,
      notification_status: 'pending',
    })
    .select('id')
    .single();

  if (insertError || !inserted) {
    console.error('Database insert error:', insertError?.message);
    return new Response(
      JSON.stringify({ error: 'Unable to save inquiry right now. Please try again later.' }),
      { status: 500, headers: corsHeaders },
    );
  }

  // Attempt transactional email notification via Resend if configured.
  const resendApiKey = Deno.env.get('RESEND_API_KEY');
  const agencyEmail = Deno.env.get('AGENCY_NOTIFICATION_EMAIL');
  const fromEmail = Deno.env.get('RESEND_FROM_EMAIL') || 'VS WebTech <onboarding@resend.dev>';

  let emailSent = false;
  let notificationStatus: 'sent' | 'failed' | 'skipped' = 'skipped';

  if (resendApiKey && agencyEmail) {
    try {
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [agencyEmail],
          reply_to: email,
          subject: `New VS WebTech Inquiry: ${businessName} (${service})`,
          html: `
            <h2>New Project Inquiry — VS WebTech</h2>
            <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
            <p><strong>Business:</strong> ${escapeHtml(businessName)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>WhatsApp / Phone:</strong> ${escapeHtml(phone)}</p>
            <p><strong>Service:</strong> ${escapeHtml(service)}</p>
            <p><strong>Industry:</strong> ${escapeHtml(industry)}</p>
            <p><strong>Estimated Budget:</strong> ${escapeHtml(budget)}</p>
            <p><strong>Timeline:</strong> ${escapeHtml(timeline)}</p>
            <p><strong>Description:</strong></p>
            <p>${escapeHtml(projectDescription).replace(/\n/g, '<br/>')}</p>
            <hr/>
            <p style="font-size:12px;color:#64748b;">Inquiry ID: ${escapeHtml(inserted.id)}</p>
          `,
        }),
      });

      if (emailRes.ok) {
        emailSent = true;
        notificationStatus = 'sent';
      } else {
        notificationStatus = 'failed';
        console.error('Resend notification failed with status:', emailRes.status);
      }
    } catch (err) {
      notificationStatus = 'failed';
      console.error('Resend delivery error:', err instanceof Error ? err.message : 'Unknown');
    }
  }

  // Update notification status safely without blocking the client response.
  await supabase
    .from('inquiries')
    .update({ notification_status: notificationStatus })
    .eq('id', inserted.id);

  return new Response(
    JSON.stringify({
      success: true,
      inquiryId: inserted.id,
      emailSent,
    }),
    { status: 200, headers: corsHeaders },
  );
});
