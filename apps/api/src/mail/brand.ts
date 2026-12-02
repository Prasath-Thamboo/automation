/**
 * Logo de la charte v2.0 (`brand/velekya-logo-complet.svg`, qui fait référence)
 * dans ce que l'API produit : emails et documents (devis, factures).
 *
 * - Documents HTML (imprimés / ouverts dans un navigateur) : SVG en ligne.
 * - Emails : les clients mail n'affichent pas le SVG → PNG joint au message et
 *   référencé par `cid:` ; `MailService` l'attache dès que le HTML y fait
 *   référence (`brand-logo-png.ts`, généré par `brand/generate-email-logo.mjs`).
 *
 * Seuls les emails de Velekya au patron portent le logo — jamais les réponses
 * d'un employé virtuel aux clients du patron (canal email, Lot 12).
 */

/** Identifiant de l'image intégrée dans les emails. */
export const EMAIL_LOGO_CID = "velekya-logo";

/** Logo complet en SVG, 200 × 60 par défaut (redimensionnable en CSS). */
export const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 300" width="200" height="60" role="img" aria-label="Velekya">
  <g transform="translate(20,0) scale(0.586)">
    <rect x="0" y="0" width="512" height="512" rx="120" ry="120" fill="#0F1F2E"/>
    <polygon points="118,150 162,150 256,318 350,150 394,150 256,392" fill="#FFFFFF"/>
    <circle cx="394" cy="130" r="52" fill="none" stroke="#9E1F3F" stroke-width="5" stroke-linecap="round" stroke-dasharray="262 64" transform="rotate(-90 394 130)"/>
    <circle cx="394" cy="130" r="20" fill="#9E1F3F"/>
  </g>
  <path d="M385 175.65 406 111.9H428.35L397.6 195H372.1L341.5 111.9H364ZM514.85 159.75H454.1Q454.85 168.75 460.4 173.85Q465.95 178.95 474.05 178.95Q485.75 178.95 490.7 168.9H513.35Q509.75 180.9 499.55 188.62Q489.35 196.35 474.5 196.35Q462.5 196.35 452.98 191.02Q443.45 185.7 438.12 175.95Q432.8 166.2 432.8 153.45Q432.8 140.55 438.05 130.8Q443.3 121.05 452.75 115.8Q462.2 110.55 474.5 110.55Q486.35 110.55 495.73 115.65Q505.1 120.75 510.28 130.12Q515.45 139.5 515.45 151.65Q515.45 156.15 514.85 159.75ZM493.7 145.65Q493.55 137.55 487.85 132.68Q482.15 127.8 473.9 127.8Q466.1 127.8 460.78 132.53Q455.45 137.25 454.25 145.65ZM549.75 84V195H528.75V84ZM645.1 159.75H584.35Q585.1 168.75 590.65 173.85Q596.2 178.95 604.3 178.95Q616 178.95 620.95 168.9H643.6Q640 180.9 629.8 188.62Q619.6 196.35 604.75 196.35Q592.75 196.35 583.23 191.02Q573.7 185.7 568.38 175.95Q563.05 166.2 563.05 153.45Q563.05 140.55 568.3 130.8Q573.55 121.05 583 115.8Q592.45 110.55 604.75 110.55Q616.6 110.55 625.98 115.65Q635.35 120.75 640.53 130.12Q645.7 139.5 645.7 151.65Q645.7 156.15 645.1 159.75ZM623.95 145.65Q623.8 137.55 618.1 132.68Q612.4 127.8 604.15 127.8Q596.35 127.8 591.03 132.53Q585.7 137.25 584.5 145.65ZM708.2 195 680 159.6V195H659V84H680V147.15L707.9 111.9H735.2L698.6 153.6L735.5 195ZM824.1 111.9 772.65 234.3H750.3L768.3 192.9L735 111.9H758.55L780 169.95L801.75 111.9ZM865.9 110.55Q875.2 110.55 882.17 114.3Q889.15 118.05 893.35 123.75V111.9H914.5V195H893.35V182.85Q889.3 188.7 882.17 192.52Q875.05 196.35 865.75 196.35Q855.25 196.35 846.62 190.95Q838 185.55 832.98 175.73Q827.95 165.9 827.95 153.15Q827.95 140.55 832.98 130.8Q838 121.05 846.62 115.8Q855.25 110.55 865.9 110.55ZM871.3 129Q865.45 129 860.5 131.85Q855.55 134.7 852.47 140.18Q849.4 145.65 849.4 153.15Q849.4 160.65 852.47 166.28Q855.55 171.9 860.58 174.9Q865.6 177.9 871.3 177.9Q877.15 177.9 882.25 174.98Q887.35 172.05 890.35 166.57Q893.35 161.1 893.35 153.45Q893.35 145.8 890.35 140.32Q887.35 134.85 882.25 131.93Q877.15 129 871.3 129Z" fill="#0F1F2E"/>
</svg>`;

const BODY_STYLE =
  "font-family:system-ui,-apple-system,Segoe UI,sans-serif;color:#1B2A38;line-height:1.5;";

/** En-tête d'email : le logo, 160 × 48. */
export const EMAIL_LOGO_HTML = `<p style="margin:0 0 24px;"><img src="cid:${EMAIL_LOGO_CID}" alt="Velekya" width="160" height="48" style="display:block;border:0;outline:none;"></p>`;

/** Gabarit commun des emails envoyés par Velekya : logo, contenu, signature. */
export function emailShell(bodyHtml: string): string {
  return `<!doctype html><html lang="fr"><body style="${BODY_STYLE}">${EMAIL_LOGO_HTML}${bodyHtml}<p style="margin-top:24px;">— Velekya</p></body></html>`;
}
