import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
    const { token, newPassword } = await req.json();

    if (!token || !newPassword) {
        return NextResponse.json({ message: "Token and new password required" }, { status: 400 });
    }

    try {
        const payload: any = jwt.verify(token, process.env.JWT_SECRET!);
        const userId = payload.userId;

        // Update password in DB
        await prisma.user.update({
            where: { id: userId },
            data: { password: newPassword },
        });

        return NextResponse.json({ message: "Password reset successful" }, { status: 200 });
    } catch (err) {
        console.log(err);
        return NextResponse.json({ message: "Invalid or expired token" }, { status: 401 });
    }
}
