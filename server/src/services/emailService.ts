import nodemailer from 'nodemailer';
import { config } from '../config/env';

const transporter = nodemailer.createTransport({
  host: config.smtp.host,
  port: config.smtp.port,
  secure: config.smtp.secure,
  auth: config.smtp.user
    ? { user: config.smtp.user, pass: config.smtp.pass }
    : undefined,
});

export interface ContactEmailPayload {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface QuoteEmailPayload {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  projectDescription: string;
  budget: string;
  timeline: string;
}

export async function sendContactEmail(payload: ContactEmailPayload): Promise<void> {
  await transporter.sendMail({
    from: config.smtp.from,
    to: config.contactTo,
    replyTo: payload.email,
    subject: `New Contact Enquiry – ${payload.name}`,
    text: [
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Phone: ${payload.phone}`,
      ``,
      `Message:`,
      payload.message,
    ].join('\n'),
    html: `
      <h2 style="font-family:sans-serif;color:#000;">New Contact Enquiry</h2>
      <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse;">
        <tr><td style="padding:4px 12px 4px 0;font-weight:600;">Name</td><td>${escape(payload.name)}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;font-weight:600;">Email</td><td><a href="mailto:${escape(payload.email)}">${escape(payload.email)}</a></td></tr>
        <tr><td style="padding:4px 12px 4px 0;font-weight:600;">Phone</td><td>${escape(payload.phone)}</td></tr>
      </table>
      <h3 style="font-family:sans-serif;margin-top:16px;">Message</h3>
      <p style="font-family:sans-serif;white-space:pre-wrap;">${escape(payload.message)}</p>
    `,
  });
}

export async function sendQuoteEmail(payload: QuoteEmailPayload): Promise<void> {
  await transporter.sendMail({
    from: config.smtp.from,
    to: config.contactTo,
    replyTo: payload.email,
    subject: `New Quote Request – ${payload.serviceType} – ${payload.name}`,
    text: [
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Phone: ${payload.phone}`,
      `Service: ${payload.serviceType}`,
      `Budget: ${payload.budget}`,
      `Timeline: ${payload.timeline}`,
      ``,
      `Project Description:`,
      payload.projectDescription,
    ].join('\n'),
    html: `
      <h2 style="font-family:sans-serif;color:#000;">New Quote Request</h2>
      <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse;">
        <tr><td style="padding:4px 12px 4px 0;font-weight:600;">Name</td><td>${escape(payload.name)}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;font-weight:600;">Email</td><td><a href="mailto:${escape(payload.email)}">${escape(payload.email)}</a></td></tr>
        <tr><td style="padding:4px 12px 4px 0;font-weight:600;">Phone</td><td>${escape(payload.phone)}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;font-weight:600;">Service</td><td>${escape(payload.serviceType)}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;font-weight:600;">Budget</td><td>${escape(payload.budget)}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;font-weight:600;">Timeline</td><td>${escape(payload.timeline)}</td></tr>
      </table>
      <h3 style="font-family:sans-serif;margin-top:16px;">Project Description</h3>
      <p style="font-family:sans-serif;white-space:pre-wrap;">${escape(payload.projectDescription)}</p>
    `,
  });
}

/** Simple HTML escape to prevent injection in email HTML. */
function escape(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
