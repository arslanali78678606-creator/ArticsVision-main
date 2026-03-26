import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function GET() {
    const plans = await prisma.pricingPlan.findMany({
        where: { active: true },
        orderBy: { sort: "asc" },
    });
    return new Response(JSON.stringify(plans));
}