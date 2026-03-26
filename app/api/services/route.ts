import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function GET() {
    const services = await prisma.service.findMany({
        where: { active: true },
        orderBy: { sort: "asc" },
    });
    return new Response(JSON.stringify(services));
}