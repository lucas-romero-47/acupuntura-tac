import { ActionBar } from "@/components/ActionBar";
import { Closing } from "@/components/Closing";
import { Hero } from "@/components/Hero";
import { Dolencias, Estudios } from "@/components/LoQueSoluciona";
import { Nav } from "@/components/Nav";
import { Productos } from "@/components/Productos";
import { QuienesSomos } from "@/components/QuienesSomos";
import { Servicios, Sesion } from "@/components/Servicios";
import { Testimonios } from "@/components/Testimonios";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <QuienesSomos />
        <Dolencias />
        <Estudios />
        <Testimonios />
        <Servicios />
        <Sesion />
        <Productos />
      </main>
      <Closing />
      <ActionBar />
    </>
  );
}
