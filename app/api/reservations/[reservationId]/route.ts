import getCurrentUser from "@/app/actions/getCurrentUser";
import { prisma } from "@/app/libs/prismadb";
import { NextResponse } from "next/server";

type IParams = Promise<{reservationId: string}>

export async function DELETE(request: Request, {params}: {params: IParams}) {
  const currentUser = await getCurrentUser();

  if(!currentUser) {
    return NextResponse.error();
  }

  const {reservationId} = await params;

  if(!reservationId || typeof reservationId !== 'string') {
    throw new Error('Invalid ID');
  }

  const reservation = await prisma.reservation.deleteMany({
    where: {
      id: reservationId,
      OR: [
        // The user who created the reservation
        {userId: currentUser.id},
        // The user who created the listing for which the reservation was made
        {listing: {userId: currentUser.id}}
      ]
    }
  });

  return NextResponse.json(reservation);
}

