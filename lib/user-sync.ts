import { currentUser } from "@clerk/nextjs/server";
import { prisma } from "./db";

export async function getOrCreateUser() {
    const clerkUser = await currentUser();
    if (!clerkUser) {
        throw new Error("Unauthorized");
    }

    const existing = await prisma.user.findUnique({
        where: { clerkId: clerkUser.id },
    });
    if (existing) return existing;

    const primary = clerkUser.primaryEmailAddress ?? clerkUser.emailAddresses[0];
    const profile = {
        name: `${clerkUser.firstName ?? ""} ${clerkUser.lastName ?? ""}`.trim() || clerkUser.username || null,
        imageUrl: clerkUser.imageUrl || null,
    };
    // The email column is required and unique, so accounts that cannot
    // claim a real address get one derived from their Clerk id.
    let email = primary?.emailAddress ?? `${clerkUser.id}@no-email.invalid`;

    const owner = primary ? await prisma.user.findUnique({ where: { email } }) : null;
    if (owner) {
        // Same person under a new Clerk id (for example, after switching
        // Clerk instances). Only a verified address proves that.
        if (primary?.verification?.status === "verified") {
            return prisma.user.update({
                where: { id: owner.id },
                data: { clerkId: clerkUser.id, ...profile },
            });
        }
        email = `${clerkUser.id}@no-email.invalid`;
    }

    // upsert: two first requests at once must not both insert.
    return prisma.user.upsert({
        where: { clerkId: clerkUser.id },
        update: {},
        create: { clerkId: clerkUser.id, email, ...profile },
    });
}
