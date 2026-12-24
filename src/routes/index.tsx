import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { HomeHero } from "@/components/home/HomeHero";
import { CampusPreview } from "@/components/home/CampusPreview";
import { CatalogExplorer } from "@/components/home/CatalogExplorer";
import { CertificateSection } from "@/components/home/CertificateSection";
import { AiSection, BlogSection, FinalCta, FormatsSection, IntroSection, MethodSection, RequirementsFaqSection, TeachersSection } from "@/components/home/HomeSections";
import { PathFinder } from "@/components/home/PathFinder";
import { TopicMarquee } from "@/components/home/TopicMarquee";

const heroImage = "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=88";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NODOTECH | Formación digital gratuita en Cartagena" },
      { name: "description", content: "Aprende programación, IA, datos, marketing y más con programas y cursos gratuitos para residentes de Cartagena de Indias." },
      { property: "og:title", content: "NODOTECH | El conocimiento abre caminos" },
      { property: "og:description", content: "Formación digital gratuita para aprender, practicar y construir tu futuro desde Cartagena." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: heroImage },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return <PublicLayout><HomeHero /><TopicMarquee /><IntroSection /><CatalogExplorer /><FormatsSection /><PathFinder /><CampusPreview /><CertificateSection /><AiSection /><MethodSection /><TeachersSection /><RequirementsFaqSection /><BlogSection /><FinalCta /></PublicLayout>;
}
