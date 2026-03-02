import nodemailer from "nodemailer";
import "dotenv/config";

const verifyEmail = async(email, token) => {
    try {
        const transport = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL,
                pass: process.env.PASS
            }
        })

        const mailConfig = {
            from: process.env.EMAIL,
            to: email,
            subject: "Verify Token",
            text: `http://localhost:5173/user/verify/${token}`
        }

        try {
            await transport.sendMail(mailConfig);
            console.log("Email sent successfully");
        } catch (error) {
            console.log("Could not send Email", error.message);
        }

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
};

export default verifyEmail;