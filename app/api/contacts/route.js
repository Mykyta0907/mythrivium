import nodemailer from "nodemailer";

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
            console.log("SMTP connection successful");
        } catch (verifyError){
            console.error("SMTP verification failed:", verifyError.message);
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
                console.error("Email sending error:", err.message);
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
