import type { Metadata } from "next";
import { accordSousTraitance } from "@velekya/copy";
import { ContentPage, ContentSection } from "@/components/marketing-page";

export const metadata: Metadata = {
  title: accordSousTraitance.title,
  description: accordSousTraitance.intro,
  alternates: { canonical: "/sous-traitance" },
};

export default function SousTraitancePage() {
  return (
    <ContentPage
      title={accordSousTraitance.title}
      intro={accordSousTraitance.intro}
      meta={`Dernière mise à jour : ${accordSousTraitance.lastUpdated}`}
    >
      {accordSousTraitance.sections.map((s) => (
        <ContentSection key={s.heading} heading={s.heading} paragraphs={s.paragraphs} />
      ))}
    </ContentPage>
  );
}
