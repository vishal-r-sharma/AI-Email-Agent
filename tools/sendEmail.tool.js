import nodemailer from "nodemailer";
import { tool } from "@langchain/core/tools";
import { z } from "zod";

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendEmailTool = tool(
  async ({ to, subject, html }) => {

    console.log("Sending email to:", to);

    await transporter.sendMail({
      from: `AI Agent System <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html
    });

    return `Email sent successfully to ${to}`;
  },
  {
    name: "send_email",
    description: `
Use this tool when the user asks to send an email.

You MUST generate:
- a professional email subject
- an HTML formatted email body

The HTML must contain:
- greeting
- message content
- closing signature

Example HTML structure:

<div>
  <p>Dear ...</p>
  <p>Message content</p>
  <br/>
  <p>Best regards,<br/>AI Assistant</p>
</div>
`,
    schema: z.object({
      to: z.string().describe("Recipient email address"),
      subject: z.string().describe("Short professional subject line"),
      html: z.string().describe("Full HTML email body")
    })
  }
);

export default sendEmailTool;