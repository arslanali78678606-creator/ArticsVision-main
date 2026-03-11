import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email } = body;

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return NextResponse.json(
                { error: "Please provide a valid email address." },
                { status: 400 }
            );
        }

        const existing = await prisma.newsletterSubscriber.findUnique({
            where: { email: email.trim().toLowerCase() },
        });

        if (existing) {
            return NextResponse.json(
                { error: "You're already subscribed!" },
                { status: 409 }
            );
        }

        await prisma.newsletterSubscriber.create({
            data: { email: email.trim().toLowerCase() },
        });

        return NextResponse.json(
            { success: true, message: "Successfully subscribed to our newsletter!" },
            { status: 201 }
        );
    } catch (error) {
        console.error("Newsletter error:", error);
        return NextResponse.json(
            { error: "Something went wrong. Please try again." },
            { status: 500 }
        );
    }
}

export async function GET() {
    try {
        const subscribers = await prisma.newsletterSubscriber.findMany({
            orderBy: { subscribedAt: "desc" },
        });
        return NextResponse.json(subscribers);
    } catch (error) {
        console.error("Fetch subscribers error:", error);
        return NextResponse.json({ error: "Failed to fetch subscribers" }, { status: 500 });
    }
}
