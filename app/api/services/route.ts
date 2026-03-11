import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
    try {
        const services = await prisma.service.findMany({
            where: { active: true },
            orderBy: { order: "asc" },
        });
        const parsed = services.map((s) => ({
            ...s,
            features: JSON.parse(s.features),
        }));
        return NextResponse.json(parsed);
    } catch (error) {
        console.error("Fetch services error:", error);
        return NextResponse.json({ error: "Failed to fetch services" }, { status: 500 });
    }
}
