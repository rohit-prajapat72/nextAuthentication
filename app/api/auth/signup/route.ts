import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
    try {
        const { name, email, password } = await req.json();

        if (!name || !email || !password) {
            return NextResponse.json({ message: 'All fields required' }, { status: 400 });
        }

        // check user is allready exists
        const existingUser = await prisma.user.findUnique({
            where: { email },
        })
        if (existingUser) {
            return NextResponse.json({ message: 'User Allready Exists' }, { status: 400 })
        }

        // hash password
        const hashPassword = await bcrypt.hash(password, 10)

        // save new user
        await prisma.user.create({
            data: {
                name,
                email,
                password: hashPassword
            }
        })

        return NextResponse.json({ message: 'User Created Successfully' }, { status: 201 })
    } catch (err) {
        console.log(err);
        return NextResponse.json({ message: 'Something Went Wrong' }, { status: 500 })
    }
}