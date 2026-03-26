import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function GET() {
    const testimonials = await prisma.testimonial.findMany({
        where: { active: true },
    });
    return new Response(JSON.stringify(testimonials));
}