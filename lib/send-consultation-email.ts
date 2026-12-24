import nodemailer from "nodemailer";
import { formatSlot } from "@/lib/booking-slots";
import { siteConfig } from "@/lib/config/site";
import type { ContactFormData } from "@/lib/validation/contact";

/** Emails a consultation request to the company inboxes. Throws if it can't be sent. */
export async function sendConsultationEmail(data: ContactFormData) {
  const pass = process.env.SMTP_PASSWORD;
  if (!pass) throw new Error("SMTP_PASSWORD is not set");

  const slot = formatSlot(data.slot);
  // SMTP_PASSWORD belongs to the hr@ mailbox, so mail is sent from there
  const user = process.env.SMTP_USER || siteConfig.hrEmail;
  const transport = nodemailer.createTransport({
    // promisync.in mail is hosted by GoDaddy
    host: process.env.SMTP_HOST || "smtpout.secureserver.net",
    port: Number(process.env.SMTP_PORT || 465),
    secure: true,
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  await transport.sendMail({
    from: { name: "Promisync Website", address: user },
    to: [siteConfig.email, siteConfig.hrEmail],
    replyTo: { name: data.name, address: data.email },
    subject: `Consultation request: ${data.name} (${slot})`,
    text: [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Company: ${data.company || "-"}`,
      `Team size: ${data.teamSize}`,
      `Focus area: ${data.topic}`,
      `Preferred slot: ${slot}`,
      "",
      "Brief:",
      data.brief || "-",
      "",
      "Reply to this email to answer the customer directly.",
    ].join("\n"),
  });
}
