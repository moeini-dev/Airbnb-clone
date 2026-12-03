import { Suspense } from "react";
import getCurrentUser from "../actions/getCurrentUser";
import EmptyState from "../components/EmptyState";
import { connection } from "next/server";
import getReservations from "../actions/getReservations";
import TripsClient from "./TripsClient";

export const instant = false;

async function TripPage() {
  const currentUser = await getCurrentUser();
  
  if(!currentUser) {
    return(
      <EmptyState 
        title="Unauthorized"
        subtitle="Please login"
      />
    );
  }

  const reservations = await getReservations({
    userId: currentUser.id
  });

  if(reservations.length == 0) {
    return(
      <EmptyState 
        title="No trips found"
        subtitle="Looks like you haven't reserved any trips"
      />
    );
  }

  return(
    <TripsClient 
      reservations={reservations}
      currentUser={currentUser}
    />
  )
};

export default TripPage;