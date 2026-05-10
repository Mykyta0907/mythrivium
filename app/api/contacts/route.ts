import nodemailer from "nodemailer";
import { NextResponse, NextRequest } from "next/server";


export async function POST(req: NextRequest) {
  try {
    const { to, text } = await req.json();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    try {
      await transporter.verify();
    }
    catch (verifyError) {
      return NextResponse.json(
          { message: "SMTP connection failed", error: verifyError instanceof Error ? verifyError.message : "Unknown error" },
          { status: 500 },
      );
    }

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject: "Mythrivium",
      text,
    });

    return NextResponse.json({ message: "Email sent successfully" }, { status: 200 });

  }
  catch (error) {
    return NextResponse.json(
        { message: "Email sending failed", error: error instanceof Error ? error.message : "Unknown error" },
        { status: 500 },
    );
  }
}
