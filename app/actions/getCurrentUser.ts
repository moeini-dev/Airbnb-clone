import 'server-only';

import { authOptions } from "@/pages/api/auth/[...nextauth]";
import { getServerSession, Session } from "next-auth";
import { prisma } from "../libs/prismadb";
import { User } from "../generated/prisma/client";
import { connection } from 'next/server';

export default async function getCurrentUser(): Promise<User | null> {
    // This line prevents errors caused by calling getCurrentUser during build time
    // in another words, it tells Next.js not to run this function during build time
    // run it only when an actual request comes in the runtime
    await connection();
    const session = await getServerSession(authOptions); 

    if(!session?.user?.email) {
      return null;
    }

    const currentUser = await prisma.user.findUnique({
      where: {
        email: session.user.email as string
      }
    });

    if(!currentUser) {
      return null;
    }

    return currentUser;
}