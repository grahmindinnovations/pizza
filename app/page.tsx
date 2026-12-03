"use client";

import Intro from "@/components/Intro";
import Nav from "@/components/Nav";
import Ticker from "@/components/Ticker";
import Hero from "@/components/Hero";
import Visit from "@/components/Visit";
import Kitchen from "@/components/Kitchen";
import DiningStrips from "@/components/DiningStrips";
import DrinkReel from "@/components/DrinkReel";
import Offers from "@/components/Offers";
import MenuBook from "@/components/MenuBook";
import OvenDough from "@/components/OvenDough";
import Nights from "@/components/Nights";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";
import MobileHome from "@/components/MobileHome";
import { LanguageProvider } from "@/components/Language";
import { OrderProvider } from "@/components/OrderContext";

export default function Home() {
  return (
    <LanguageProvider>
    <OrderProvider>
      <div className="only-desk">
        <Intro />
        <Nav />
        <Hero />
        <Visit />
        <Kitchen />
        <DiningStrips />
        <DrinkReel />
        <Offers />
        <MenuBook />
        <OvenDough />
        <Nights />
        <Booking />
        <Footer />
        <Ticker />
      </div>
      <div className="only-mob">
        <MobileHome />
      </div>
    </OrderProvider>
    </LanguageProvider>
  );
}
