import Container from "./components/Container";
import EmptyState from "./components/EmptyState";
import getListings, { IListingsParams } from "./actions/getListings";
import ListingCard from "./components/Listings/ListingCard";
import getCurrentUser from "./actions/getCurrentUser";

// Without this line of code, the expression 'const listings = await getListings();' is impossible here.
export const instant = false;

type SearchParams = Promise<{[key: string]: IListingsParams}>

export default async function Home(props: {
  searchParams: SearchParams
}) {

  const params = await props.searchParams;

  const listings = await getListings(params);
  const currentUser = await getCurrentUser();


  if(listings.length === 0) {
    return(
      <EmptyState showReset />
    );
  }

  return (
    <Container>
      <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        xl:grid-cols-5
        2xl:grid-cols-6
        pt-24
        gap-8
      ">
        {listings.map((listing) => {
          return(
            <ListingCard
              currentUser={currentUser}
              key={listing.id}
              data={listing}
            />
          );
        })}
      </div>
    </Container>
  );
}
