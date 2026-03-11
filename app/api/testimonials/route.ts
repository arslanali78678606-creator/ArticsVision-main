import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
    try {
        const testimonials = await prisma.testimonial.findMany({
            where: { active: true },
            orderBy: { order: "asc" },
        });
        return NextResponse.json(testimonials);
    } catch (error) {
        console.error("Fetch testimonials error:", error);
        return NextResponse.json({ error: "Failed to fetch testimonials" }, { status: 500 });
    }
}
