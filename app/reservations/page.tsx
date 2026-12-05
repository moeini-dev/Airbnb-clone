import getCurrentUser from "../actions/getCurrentUser";
import getReservations from "../actions/getReservations";
import EmptyState from "../components/EmptyState";
import ReservationsClient from "./ReservationsClient";

export const instant = false;

async function ReservationsPage() {
  const currentUser = await getCurrentUser();

  if(!currentUser) {
    return (
      <EmptyState 
        title="Unauthorized"
        subtitle="Please login"
      />
    );
  }

  // The reservations that other users made on the listing this user (author) has made.
  const reservations = await getReservations({
    authorId: currentUser.id
  });
  
  if(!reservations || reservations.length === 0) {
    return(<EmptyState 
      title="No reservations found"
      subtitle="Looks like there is no reservation on your properties."
    />);
  }

  return(
    <ReservationsClient 
      reservations={reservations}
      currentUser={currentUser}
    />
  )

}

export default ReservationsPage;