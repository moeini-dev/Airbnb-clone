import type { Metadata } from "next";
import {Nunito} from 'next/font/google';
import "./globals.css";
import Navbar from "./components/navbar/Navbar";
import RegisterModal from "./components/Modals/RegisterModal";
import { Toaster } from "react-hot-toast";
import LoginModal from "./components/Modals/LoginModal";
import RentModal from "./components/Modals/RentModal";
import SearchModal from "./components/Modals/SearchModal";
import { Suspense } from "react";

const fontNunito = Nunito({subsets: ['latin']});

export const metadata: Metadata = {
  title: "Airbnb Clone",
  description: "An Airbnb clone using Next.js",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full antialiased`}
    >
      <body className={`${fontNunito.className} min-h-full flex flex-col`}>
        <Toaster />
        <Suspense>
          <SearchModal />
        </Suspense>
        <RegisterModal />
        <LoginModal />
        <RentModal />
        <Navbar />
        <div className="pb-20 pt-28">
          {children}
        </div>
      </body>
    </html>
  );
}
