import { SmoothScrollProvider } from "@/components/providers/SmoothScroll";
import { Preloader } from "@/components/layout/Preloader";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroExperience } from "@/components/sections/HeroExperience";
import { About } from "@/components/sections/About";
import { Solutions } from "@/components/sections/Solutions";
import { Works } from "@/components/sections/Works";
import { Clients } from "@/components/sections/Clients";
import { Method } from "@/components/sections/Method";
import { Differentials } from "@/components/sections/Differentials";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <Preloader />
      <Header />
      <main id="conteudo">
        <HeroExperience />
        <About />
        <Solutions />
        <Method />
        <Clients />
        <Works />
        <Differentials />
        <Contact />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
