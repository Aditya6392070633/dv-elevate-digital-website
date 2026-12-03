import nodemailer from "nodemailer";
import { formatEnquiry } from "../src/data/enquiry.js";

const mailbox = "Deepak954807@gmail.com";
const limits = { name: 100, email: 200, company: 150, phone: 45, timezone: 80, service: 150, budget: 100, message: 3000 };
const required = new Set(["name", "email", "service", "message"]);
const attempts = new Map();
const windowMs = 10 * 60 * 1000;

function readFields(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const result = {};
  for (const [key, max] of Object.entries(limits)) {
    const raw = body[key] ?? "";
    if (typeof raw !== "string" || raw.length > max) return null;
    const value = raw.trim();
    if (required.has(key) && !value) return null;
    if (key !== "message" && /[\r\n\u0000]/.test(value)) return null;
    result[key] = value;
  }
  if (!/^[^\s@<>,;:"\\]+@[^\s@<>,;:"\\]+\.[^\s@<>,;:"\\]+$/.test(result.email)) return null;
  return result;
}

// A small local burst limit complements the host's public endpoint protections.
function withinBurstLimit(address) {
  const now = Date.now();
  for (const [key, entry] of attempts) {
    if (entry.until <= now) attempts.delete(key);
  }
  const entry = attempts.get(address) || { count: 0, until: now + windowMs };
  if (entry.count >= 5) return false;
  entry.count++;
  attempts.set(address, entry);
  return true;
}

export default async function sendMail(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false });
  }
  if (req.headers.origin) {
    let host;
    try { host = new URL(req.headers.origin).host; } catch { host = ""; }
    if (!host || host !== req.headers.host) return res.status(403).json({ ok: false });
  }
  if (!(req.headers["content-type"] || "").toLowerCase().startsWith("application/json")) {
    return res.status(415).json({ ok: false });
  }
  const fields = readFields(req.body);
  if (!fields) return res.status(400).json({ ok: false });

  const password = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!password) return res.status(503).json({ ok: false });
  const address = String(req.headers["x-vercel-forwarded-for"] || req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "local").split(",")[0].trim();
  if (!withinBurstLimit(address)) {
    res.setHeader("Retry-After", "600");
    return res.status(429).json({ ok: false });
  }
  try {
    const transport = nodemailer.createTransport({
      host: "smtp.gmail.com", port: 465, secure: true,
      auth: { user: mailbox, pass: password },
      connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 15000,
      disableFileAccess: true, disableUrlAccess: true,
    });
    const info = await transport.sendMail({
      from: { name: "DV Elevate Digital website", address: mailbox },
      to: mailbox,
      replyTo: { name: fields.name, address: fields.email },
      subject: `Project enquiry: ${fields.service} – ${fields.name}`,
      text: formatEnquiry(fields),
    });
    if (info.accepted?.some(value => value.toLowerCase() === mailbox.toLowerCase())) {
      return res.status(200).json({ ok: true });
    }
  } catch {
    // Keep account credentials, provider details and the visitor's brief out of the response.
  }
  return res.status(502).json({ ok: false });
}
