import nodemailer from "nodemailer";
import { resolve } from "dns";

export async function POST (req) {
    try{
        const {to, text} = await req.json();

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD,
            },
        });

        try{
            await transporter.verify();
        } catch (verifyError){
            return Response.json(
                {message: "SMTP connection failed", error: verifyError.message},
                {status: 500}
            )
        }

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to,
            subject: "Mythrivium",
            text,
        }, (err, info) => {
            if (err) {
                resolve(
                    Response.json(
                        {message: "Email sending failed", error: err.message},
                        {status: 500}
                    )
                );
            } else {
                console.log("📨 Email sent successfully:", info.response);
                resolve(Response.json({message: "Email sent successfully"}, {status: 200}));
            }
        });

        return Response.json({message: "Email sent successfully"}, {status: 200});

    } catch (error){
        console.error(error);
        return Response.json(
            {message: "Email sending failed", error: error.message},
            {status: 500}
        );
    }
}
