import { ContactSection } from "./components/ContactSection.tsx";
import { EditingSection } from "./components/EditingSection.tsx";
import { Footer } from "./components/Footer.tsx";
import { HomeSection } from "./components/HomeSection.tsx";
import { Nav } from "./components/Nav.tsx";
import { ResultsSection } from "./components/ResultsSection.tsx";
import { UgcSection } from "./components/UgcSection.tsx";
import { ViralSection } from "./components/ViralSection.tsx";
import { UiProvider } from "./context/UiProvider.tsx";
import { jsonLd } from "./data/catalog.ts";

function Ambient() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute -left-24 top-[-8rem] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(229,216,197,0.9),transparent_68%)] blur-2xl" />
      <div className="absolute right-[-6rem] top-[18rem] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(243,236,225,0.95),transparent_70%)] blur-3xl" />
      <div className="absolute bottom-[8%] left-[18%] h-[20rem] w-[20rem] rounded-full bg-[radial-gradient(circle,rgba(156,138,121,0.16),transparent_70%)] blur-3xl" />
    </div>
  );
}

export default function App() {
  return (
    <UiProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip-link" href="#inicio">
        Saltar al contenido
      </a>
      <Ambient />
      <Nav />
      <main className="overflow-x-clip">
        <HomeSection />
        <UgcSection />
        <EditingSection />
        <ViralSection />
        <ResultsSection />
        <ContactSection />
      </main>
      <Footer />
    </UiProvider>
  );
}
