import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
    try {
        const plans = await prisma.pricingPlan.findMany({
            where: { active: true },
            orderBy: { order: "asc" },
        });
        const parsed = plans.map((p) => ({
            ...p,
            features: JSON.parse(p.features),
        }));
        return NextResponse.json(parsed);
    } catch (error) {
        console.error("Fetch pricing error:", error);
        return NextResponse.json({ error: "Failed to fetch pricing" }, { status: 500 });
    }
}
