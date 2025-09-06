import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


const prisma = new PrismaClient();

const SECRET = process.env.JWT_SECRET || "supersecretkey";

export async function POST(req: NextRequest) {
    try {
        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json({ message: 'All Fields Required' }, { status: 400 })
        }

        const user = await prisma.user.findUnique({
            where: { email }
        })

        if (!user) {
            return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!isPasswordValid) {
            return NextResponse.json({ message: "Invalid credentials" }, { status: 401 })
        }

        // generate token
        const token = jwt.sign({ id: user.id, email: user.email }, SECRET, {
            expiresIn: '1h',
        })

        const userdata = {
            name: user.name,
            email: user.email,
            token,
        }

        return NextResponse.json({ message: 'Login Successful', userdata}, { status: 200 })
    } catch (err) {
        console.log(err);
        return NextResponse.json({ message: 'Something Went Wrong' }, { status: 500 })
    }
}