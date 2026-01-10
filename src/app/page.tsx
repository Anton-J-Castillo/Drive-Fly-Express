import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Team } from "@/components/sections/team";
import { Reviews } from "@/components/sections/reviews";
import { Booking } from "@/components/sections/booking";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <Services />
      <Team />
      <Reviews />
      <Booking />
    </main>
  );
}
