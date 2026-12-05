import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const name = formData.get("name")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const phone = formData.get("phone")?.toString().trim();
    const position = formData.get("position")?.toString().trim();
    const experience =
      formData.get("experience")?.toString().trim() || "Not specified";
    const message =
      formData.get("message")?.toString().trim() || "Not provided";

    const resume = formData.get("resume");

    if (!name || !email || !phone || !position) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 },
      );
    }

    if (
      name.length > 100 ||
      email.length > 254 ||
      phone.length > 20 ||
      position.length > 100 ||
      message.length > 1000
    ) {
      return NextResponse.json(
        { error: "One or more fields exceed the allowed length." },
        { status: 400 },
      );
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !/^[+]?[0-9\s-]{10,15}$/.test(phone)
    ) {
      return NextResponse.json(
        { error: "Please enter a valid email and phone number." },
        { status: 400 },
      );
    }

    if (!(resume instanceof File) || resume.size === 0) {
      return NextResponse.json(
        { error: "Please upload your resume." },
        { status: 400 },
      );
    }

    if (resume.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Resume must be smaller than 5MB." },
        { status: 400 },
      );
    }

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    const extension = resume.name.split(".").pop()?.toLowerCase();

    if (
      !allowedTypes.includes(resume.type) ||
      !["pdf", "doc", "docx"].includes(extension || "")
    ) {
      return NextResponse.json(
        { error: "Only PDF, DOC and DOCX files are accepted." },
        { status: 400 },
      );
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT || 465),
      secure: true,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const resumeBuffer = Buffer.from(await resume.arrayBuffer());

    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: "maharashtrafire101@gmail.com",
      replyTo: email,
      subject: `New Career Application - ${name}`,
      text: `
NEW CAREER APPLICATION

Name: ${name}
Email: ${email}
Phone: ${phone}

Interested Position: ${position}
Experience: ${experience}

Message:
${message}

Resume: Attached
      `,
      attachments: [
        {
          filename: resume.name.replace(/[^a-zA-Z0-9._-]/g, "_"),
          content: resumeBuffer,
          contentType: resume.type,
        },
      ],
    });

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully!",
    });
  } catch (error) {
    console.error("Career application error:", error);

    return NextResponse.json(
      { error: "Unable to submit your application. Please try again later." },
      { status: 500 },
    );
  }
}
