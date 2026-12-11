import { Suspense } from "react";
import Container from "../Container";
import Logo from "./Logo";
import Search from "./Search";
import UserMenuHelper from "./UserMenuHelper";
import Categories from "../Categories";

function UserMenuFallback() {
  return (
    <div className="
      h-12
      min-w-12
      md:w-1/5
      rounded-full
      animate-pulse
      bg-gray-100
      cursor-not-allowed
      transition
    "></div>
  );
}

function SearchBarFallback() {
  return(
    <div
      className="
        h-12
        w-5/6
        md:w-3/6
        lg:w-2/6
        py-2
        rounded-full
        bg-gray-100
        animate-pulse
    "></div>
  )
}

console.log('Navbar rendered again');

export async function Navbar() {
  return (
    <div className="fixed w-full bg-white z-10 shadow-sm">
      <div className="
        py-4
      ">
        <Container>
          <div className="
            flex
            flex-row
            items-center
            justify-between
            gap-3
            md:gap-0
          "
          >
            <Logo />
            <Suspense fallback={<SearchBarFallback />}>
              <Search />
            </Suspense>
            <Suspense fallback={<UserMenuFallback />}>
              <UserMenuHelper />
            </Suspense>
          </div>
        </Container>
      </div>
      <Suspense>
        <Categories />
      </Suspense>
    </div>
  );
}

export default Navbar;