/**
 * « Mon compte » (web) — bloc « Vos données ». Rester factuel : les données
 * sont hébergées en France, mais certains prestataires (paiement, SMS,
 * WhatsApp, notifications) les traitent hors UE (politique de confidentialité,
 * section « Transferts hors de l'Union européenne ») — ne jamais écrire
 * qu'elles « restent en France ».
 */
export const accountDataCopy = {
  title: "Vos données",
  body: "Elles sont hébergées en France et ne servent qu'à vous. Vous pouvez tout exporter ou tout effacer.",
} as const;
