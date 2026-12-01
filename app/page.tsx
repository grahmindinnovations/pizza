"use client";

import Intro from "@/components/Intro";
import Nav from "@/components/Nav";
import Ticker from "@/components/Ticker";
import Hero from "@/components/Hero";
import SetTable from "@/components/SetTable";
import Kitchen from "@/components/Kitchen";
import DiningStrips from "@/components/DiningStrips";
import DrinkReel from "@/components/DrinkReel";
import Offers from "@/components/Offers";
import MenuBook from "@/components/MenuBook";
import OvenDough from "@/components/OvenDough";
import Nights from "@/components/Nights";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";
import { OrderProvider } from "@/components/OrderContext";

export default function Home() {
  return (
    <OrderProvider>
      <Intro />
      <Nav />
      <Hero />
      <SetTable />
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
    </OrderProvider>
  );
}
