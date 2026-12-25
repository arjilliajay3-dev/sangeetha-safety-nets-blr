import { NextResponse } from "next/server";
import * as z from "zod";
import { siteConfig } from "@/data/site";

const serverContactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z
    .string()
    .transform((val) => val.replace(/[\s\-()]/g, "").replace(/^(\+91|91|0)/, ""))
    .pipe(z.string().regex(/^[6-9]\d{9}$/, "Invalid 10-digit mobile number")),
  locality: z.string().trim().min(2).max(150),
  service: z.string().trim().min(2).max(100),
  message: z.string().max(1000).optional(),
  website_url: z.string().max(100).optional(),
  utm_source: z.string().max(100).optional(),
  utm_medium: z.string().max(100).optional(),
  utm_campaign: z.string().max(100).optional(),
  gclid: z.string().max(150).optional(),
});

const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

function cleanRateLimitMap(now: number) {
  if (rateLimitMap.size > 1000) {
    for (const [ip, timestamps] of rateLimitMap.entries()) {
      const active = timestamps.filter((time) => now - time < RATE_LIMIT_WINDOW);
      if (active.length === 0) {
        rateLimitMap.delete(ip);
      } else {
        rateLimitMap.set(ip, active);
      }
    }
  }
}

function sanitizeString(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip = forwardedFor ? forwardedFor.split(",")[0].trim() : "unknown-ip";

    const now = Date.now();
    cleanRateLimitMap(now);

    const timestamps = rateLimitMap.get(ip) || [];
    const recentRequests = timestamps.filter((time) => now - time < RATE_LIMIT_WINDOW);

    if (recentRequests.length >= MAX_REQUESTS_PER_WINDOW) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later or call +91 99720 55520." },
        { status: 429 }
      );
    }

    const body = await request.json();

    if (body.website_url) {
      return NextResponse.json({ success: true, message: "Enquiry received." });
    }

    const result = serverContactSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid form submission.", details: result.error.flatten() },
        { status: 400 }
      );
    }

    recentRequests.push(now);
    rateLimitMap.set(ip, recentRequests);

    const data = result.data;
    const name = sanitizeString(data.name);
    const phone = sanitizeString(data.phone);
    const locality = sanitizeString(data.locality);
    const service = sanitizeString(data.service);
    const message = data.message ? sanitizeString(data.message) : "";
    const utm_source = data.utm_source ? sanitizeString(data.utm_source) : "";
    const utm_medium = data.utm_medium ? sanitizeString(data.utm_medium) : "";
    const utm_campaign = data.utm_campaign ? sanitizeString(data.utm_campaign) : "";
    const gclid = data.gclid ? sanitizeString(data.gclid) : "";

    const leadPayload = {
      to: siteConfig.email,
      subject: `Website Enquiry: ${name} (${service}) - ${locality}`,
      lead: {
        name,
        phone,
        locality,
        service,
        message,
        utm_source,
        utm_medium,
        utm_campaign,
        gclid,
        submittedAt: new Date().toISOString(),
      },
    };

    console.log("Enquiry received for", siteConfig.email, leadPayload);

    if (process.env.RESEND_API_KEY) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: `${siteConfig.name} <onboarding@resend.dev>`,
            to: [siteConfig.email],
            subject: leadPayload.subject,
            html: `
              <h2>New Enquiry from sangeethasafetynets.in</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Phone:</strong> <a href="tel:+91${phone}">+91 ${phone}</a></p>
              <p><strong>Locality:</strong> ${locality}</p>
              <p><strong>Service:</strong> ${service}</p>
              <p><strong>Message:</strong> ${message || "None provided"}</p>
              ${utm_source ? `<p><strong>UTM / GCLID:</strong> ${utm_source} / ${utm_medium} / ${utm_campaign} / ${gclid}</p>` : ""}
              <p><strong>Time:</strong> ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</p>
            `,
          }),
        });
      } catch (err) {
        console.warn("Email delivery notice:", err);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Enquiry received successfully.",
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
