"use server";

import nodemailer from "nodemailer";

export type PartnerState = {
  status: "idle" | "success" | "error";
  message: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SENT = "Thanks, we have your request. We'll email you.";

/** Trims, caps the length and keeps single-line fields on one line. */
function clean(value: FormDataEntryValue | null, max: number, multiline = false) {
  const text = typeof value === "string" ? value.trim().slice(0, max) : "";
  return multiline ? text : text.replace(/[\r\n]+/g, " ");
}

export async function requestInvitation(
  _prev: PartnerState,
  formData: FormData,
): Promise<PartnerState> {
  // Honeypot: people never see this field.
  if (clean(formData.get("fax"), 200)) return { status: "success", message: SENT };

  const name = clean(formData.get("name"), 120);
  const email = clean(formData.get("email"), 200);
  const company = clean(formData.get("company"), 160);
  const site = clean(formData.get("site"), 200);
  const country = clean(formData.get("country"), 80);
  const audience = clean(formData.get("audience"), 2000, true);

  if (!name || !email || !company || !country || !audience) {
    return { status: "error", message: "Please fill in every field except the website." };
  }
  if (!EMAIL_RE.test(email)) {
    return { status: "error", message: "Please enter a valid email address." };
  }
  if (formData.get("terms") !== "yes") {
    return { status: "error", message: "Please accept the partner terms." };
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("[partners] Missing SMTP env vars");
    return {
      status: "error",
      message: "We couldn't send your request. Please email hello@cracktab.com.",
    };
  }

  const port = Number(SMTP_PORT || 465);
  try {
    await nodemailer
      .createTransport({
        host: SMTP_HOST,
        port,
        secure: port === 465, // 465 = SSL, 587 = STARTTLS
        auth: { user: SMTP_USER, pass: SMTP_PASS },
      })
      .sendMail({
        from: CONTACT_FROM || `Cracktab Website <${SMTP_USER}>`,
        to: CONTACT_TO || SMTP_USER,
        replyTo: email,
        subject: `Ring Builder partner request: ${company}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Company: ${company}`,
          `Website: ${site || "—"}`,
          `Country: ${country}`,
          `Terms accepted: ${new Date().toISOString()}`,
          "",
          "Who they work with:",
          audience,
        ].join("\n"),
      });
    return { status: "success", message: SENT };
  } catch (err) {
    console.error("[partners] send failed:", err);
    return {
      status: "error",
      message: "We couldn't send your request. Please try again or email hello@cracktab.com.",
    };
  }
}
