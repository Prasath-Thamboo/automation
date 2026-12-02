import type { OutgoingMail } from "./mail.service";
import { emailShell } from "./brand";

/**
 * Gabarit de l'email de lien magique. Vocabulaire client (§2) : on parle de
 * « connexion à votre espace », jamais de « token » ni d'« authentification ».
 */
export function magicLinkEmail(to: string, link: string, ttlMinutes: number): OutgoingMail {
  const subject = "Votre lien pour entrer dans votre espace Velekya";
  const text = [
    "Bonjour,",
    "",
    "Voici votre lien pour vous connecter à votre espace Velekya :",
    link,
    "",
    `Ce lien est valable ${ttlMinutes} minutes et ne fonctionne qu'une fois.`,
    "Si vous n'avez rien demandé, vous pouvez ignorer cet email.",
    "",
    "— Velekya",
  ].join("\n");

  const html = emailShell(`<p>Bonjour,</p>
  <p>Voici votre lien pour vous connecter à votre espace Velekya :</p>
  <p><a href="${link}" style="display:inline-block; background:#9E1F3F; color:#fff; padding:12px 20px; border-radius:12px; text-decoration:none; font-weight:600;">Ouvrir mon espace</a></p>
  <p style="color:#56677A; font-size:14px;">Ce lien est valable ${ttlMinutes} minutes et ne fonctionne qu'une fois. Si vous n'avez rien demandé, ignorez cet email.</p>`);

  return { to, subject, html, text };
}
