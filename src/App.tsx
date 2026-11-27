import { useEffect, useState } from "react";
import { Booking } from "./components/Booking";
import { Branches } from "./components/Branches";
import { Dock, Footer } from "./components/Footer";
import { Gear } from "./components/Gear";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Pricing } from "./components/Pricing";
import { Zones } from "./components/Zones";
import { isWeekendTariff, type Tariff, type Zone } from "./data";
import { useActiveSection, useMinskNow, useReveal } from "./hooks";

type Preset = { id: number; zone: Zone; packageId: string };

export function App() {
  const now = useMinskNow();
  const active = useActiveSection();
  const [menuOpen, setMenuOpen] = useState(false);
  const [tariff, setTariff] = useState<Tariff>(() => (isWeekendTariff() ? "we" : "wd"));
  const [preset, setPreset] = useState<Preset | null>(null);
  useReveal();

  useEffect(() => {
    document.body.classList.toggle("nav-open", menuOpen);
    return () => document.body.classList.remove("nav-open");
  }, [menuOpen]);

  return (
    <>
      <a className="skip" href="#main">
        К содержанию
      </a>
      <Header open={menuOpen} active={active} onOpen={setMenuOpen} />
      <main id="main">
        <Hero now={now} tariff={tariff} />
        <Zones onPick={setPreset} />
        <Gear />
        <Pricing now={now} tariff={tariff} onTariff={setTariff} />
        <Branches />
        <Booking tariff={tariff} preset={preset} />
      </main>
      <Footer />
      <Dock hidden={menuOpen} />
    </>
  );
}
