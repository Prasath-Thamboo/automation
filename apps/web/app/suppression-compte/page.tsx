import type { Metadata } from "next";
import { suppressionCompte } from "@velekya/copy";
import { ContentPage, ContentSection } from "@/components/marketing-page";

export const metadata: Metadata = {
  title: suppressionCompte.title,
  description: suppressionCompte.intro,
  alternates: { canonical: "/suppression-compte" },
};

export default function SuppressionComptePage() {
  return (
    <ContentPage
      title={suppressionCompte.title}
      intro={suppressionCompte.intro}
      meta={`Dernière mise à jour : ${suppressionCompte.lastUpdated}`}
    >
      {suppressionCompte.sections.map((s) => (
        <ContentSection key={s.heading} heading={s.heading} paragraphs={s.paragraphs} />
      ))}
    </ContentPage>
  );
}
