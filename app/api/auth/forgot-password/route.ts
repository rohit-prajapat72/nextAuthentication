import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";

const prisma = new PrismaClient()
export async function POST(req: NextRequest) {
    try {
        const { email } = await req.json();

        if (!email) {
            return NextResponse.json({ message: 'Email Required' }, { status: 400 })
        }

        const user = await prisma.user.findUnique({ where: { email } })
        if (!user) {
            return NextResponse.json({ message: 'User Not Found' }, { status: 404 })
        }

        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: '15m' })
        const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${token}`

        // create transporter to send email
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        })

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'reset password',
            html: `<p>Click the link to reset your password:</p><a href="${resetLink}">${resetLink}</a>`,
        });

        return NextResponse.json({ message: "Reset link sent to your email" }, { status: 200 });


    } catch (err) {
        console.log(err);
        return NextResponse.json({ message: 'Something went wrong' }, { status: 500 })
    }
}