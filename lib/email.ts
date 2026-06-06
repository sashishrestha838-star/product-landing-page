import nodemailer from "nodemailer";
import { businessOrderEmail, customerOrderEmail } from "./emailTemplates";
import type { OrderRecord } from "./orderSchema";

function requireEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not configured.`);
  return value;
}

function transporter() {
  return nodemailer.createTransport({
    host: requireEnv("SMTP_HOST"),
    port: Number(requireEnv("SMTP_PORT")),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: requireEnv("SMTP_USER"),
      pass: requireEnv("SMTP_PASS")
    }
  });
}

export async function sendOrderEmails(order: OrderRecord) {
  const mailer = transporter();
  const businessEmail = requireEnv("BUSINESS_EMAIL");
  const from = requireEnv("EMAIL_FROM");
  const brand = process.env.BRAND_NAME || "Ever Glow";

  await mailer.sendMail({
    from,
    to: businessEmail,
    replyTo: order.email,
    subject: `New Product Order Received - ${order.orderId}`,
    html: businessOrderEmail(order)
  });

  await mailer.sendMail({
    from,
    to: order.email,
    replyTo: from,
    subject: `Your Order Has Been Received - ${brand}`,
    html: customerOrderEmail(order)
  });
}
