import EmptyState from "@/app/components/EmptyState";
import getCurrentUser from "@/app/actions/getCurrentUser";
import getListingById from "@/app/actions/getListingById";
import ListingClient from "../ListingClient";
import getReservations from "@/app/actions/getReservations";

interface IParams {
  listingId: string;
}

export const instant = false;

async function ListingPage({params}: {params: IParams}) {

  try {
    const listing = await getListingById(params);
    const currentUser = await getCurrentUser();
    const reservations = await getReservations(params);

    if(!listing) {
      return(
        <EmptyState />
      );
    }

    return(
      <ListingClient 
        listing={listing}
        reservations={reservations}
        currentUser={currentUser}
      />
    );
 
  } catch(error) {
    return(<div>Invalid Request. Go back to the homepage.</div>)
  }


}

export default ListingPage;