import { NextResponse } from "next/server";
import { Resend } from "resend";

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char): string => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

export async function POST(request: Request) {
  try {
    const { name, email, phone, service, message, website } =
      await request.json();

    // Basic spam protection
    if (website) {
      return NextResponse.json(
        { message: "Unable to process request." },
        { status: 400 },
      );
    }

    // Validate required fields
    if (!name || !email || !phone || !service || !message) {
      return NextResponse.json(
        { message: "Please complete all required fields." },
        { status: 400 },
      );
    }

    // Validate data types
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof phone !== "string" ||
      typeof service !== "string" ||
      typeof message !== "string"
    ) {
      return NextResponse.json(
        { message: "Invalid form data." },
        { status: 400 },
      );
    }

    // Validate field lengths
    if (
      name.length > 100 ||
      email.length > 254 ||
      phone.length > 20 ||
      service.length > 100 ||
      message.length > 3000
    ) {
      return NextResponse.json(
        { message: "One or more fields are too long." },
        { status: 400 },
      );
    }

    // Validate email and phone
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const validPhone = /^[+0-9() -]{8,20}$/.test(phone);

    if (!validEmail || !validPhone) {
      return NextResponse.json(
        { message: "Please enter valid contact details." },
        { status: 400 },
      );
    }

    // Environment variables
    const apiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL;

    if (!apiKey || !contactEmail) {
      console.error("Email environment variables are missing.");

      return NextResponse.json(
        { message: "Email service is not configured." },
        { status: 500 },
      );
    }

    // Initialize Resend
    const resend = new Resend(apiKey);

    // Escape HTML values
    const safeName = escapeHtml(name.trim());
    const safeEmail = escapeHtml(email.trim());
    const safePhone = escapeHtml(phone.trim());
    const safeService = escapeHtml(service.trim());
    const safeMessage = escapeHtml(message.trim());

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: "Maha Fire Website <contact@your-verified-domain.com>",
      to: [contactEmail],
      replyTo: email.trim(),
      subject: `New Website Enquiry - ${service.trim()}`,

      text: `


New enquiry received from Maha Fire website.

Name: ${name.trim()} Email: ${email.trim()} Phone: ${phone.trim()} Service: ${service.trim()}

Message: ${message.trim()} `,

      html: `
    <div style="
      font-family: Arial, sans-serif;
      max-width: 650px;
      margin: auto;
      color: #263449;
    ">
      <div style="
        background: #172338;
        padding: 25px;
        color: white;
      ">
        <h2 style="margin: 0;">
          Maha Fire &amp; Safety Solutions
        </h2>

        <p style="color: #ff9876;">
          New Website Enquiry
        </p>
      </div>

      <div style="padding: 25px;">
        <h3>Customer Information</h3>

        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Phone:</strong> ${safePhone}</p>
        <p><strong>Service:</strong> ${safeService}</p>

        <hr />

        <h3>Message</h3>

        <p style="line-height: 1.8;">
          ${safeMessage.replace(/\n/g, "<br>")}
        </p>

        <hr />

        <p style="color: #888; font-size: 12px;">
          This enquiry was submitted through the
          Maha Fire &amp; Safety Solutions website.
        </p>
      </div>
    </div>
  `,
    });

    // Handle Resend errors
    if (error) {
      console.error("Resend email error:", error);

      return NextResponse.json(
        {
          message:
            "Unable to send your enquiry right now. Please try again later.",
        },
        { status: 500 },
      );
    }

    console.log("Email sent successfully:", data?.id);

    return NextResponse.json({
      success: true,
      message: "Your enquiry has been sent successfully.",
    });
  } catch (error) {
    console.error("Contact form error:", error);

    return NextResponse.json(
      {
        message:
          "Unable to send your enquiry right now. Please try again later.",
      },
      { status: 500 },
    );
  }
}
