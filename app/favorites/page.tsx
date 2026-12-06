import getCurrentUser from "../actions/getCurrentUser";
import getFavoriteListings from "../actions/getFavoriteListings";
import EmptyState from "../components/EmptyState";
import FavoritesClient from "./FavoritesClient";


export const instant = false;

async function FavoritePage() {

  const favoriteListings = await getFavoriteListings();
  const currentUser = await getCurrentUser();

  if(favoriteListings.length === 0) {
    return(
      <div className="">
        <EmptyState 
          title="No favorites found"
          subtitle="Looks like you have no favorites listings"
        />
      </div>
    );
  }

  return(
    <FavoritesClient 
      listings={favoriteListings}
      currentUser={currentUser}
    />
  );

}

export default FavoritePage;