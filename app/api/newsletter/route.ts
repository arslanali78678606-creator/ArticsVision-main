import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function POST(req: Request) {
    const { email } = await req.json();
    if (!email) return new Response("Email required", { status: 400 });

    const existing = await prisma.newsletterSubscriber.findUnique({
        where: { email },
    });
    if (existing) return new Response("Already subscribed", { status: 200 });

    await prisma.newsletterSubscriber.create({ data: { email } });
    return new Response("Subscribed", { status: 201 });
}