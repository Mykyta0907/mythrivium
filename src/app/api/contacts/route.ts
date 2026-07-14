import nodemailer from "nodemailer";
import { NextResponse, NextRequest } from "next/server";
import { contactRequestSchema } from "@/shared/schemas/schemas";


export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
          { message: "Invalid form data", errors: parsed.error.flatten().fieldErrors },
          { status: 400 },
      );
    }

    const { email, message } = parsed.data;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: "Mythrivium — New contact form submission",
      text: `From: ${ email }\n\n${ message }`,
    });

    return NextResponse.json({ message: "Email sent successfully" }, { status: 200 });

  }
  catch {
    return NextResponse.json(
        { message: "Email sending failed" },
        { status: 500 },
    );
  }
}
