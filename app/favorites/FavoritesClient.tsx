import Container from "../components/Container";
import Heading from "../components/Heading";
import ListingCard from "../components/Listings/ListingCard";
import { Listing, User } from "../generated/prisma/client";

interface FavoritesClientProps {
  listings: Listing[];
  currentUser?: User | null;
}

function FavoritesClient({
  listings,
  currentUser
}: FavoritesClientProps) {
  return(
    <Container>
      <Heading 
        title="Favorites"
        subtitle="List of places you have marked as your favorites"
      />
      <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        xl:grid-cols-5
        2xl:grid-cols-6
        mt-10
        gap-8
      ">
        {listings.map((listing) => (
          <ListingCard 
            key={listing.id}
            data={listing}
            currentUser={currentUser}
          />
        ))}
      </div>
    </Container>
  );
}

export default FavoritesClient;