import { describe, expect, it, vi } from "vitest";
import { EMAIL_LOGO_CID, emailShell, LOGO_SVG } from "./brand";
import { MailService } from "./mail.service";
import { magicLinkEmail } from "./templates";

const sendMail = vi.fn().mockResolvedValue({ messageId: "<m1@test>" });
vi.mock("nodemailer", () => ({ createTransport: () => ({ sendMail }) }));

const env = { MAIL_FROM: "Velekya <bonjour@velekya.fr>", SMTP_HOST: "x", SMTP_PORT: 25, SMTP_SECURE: false };

describe("logo dans les emails et documents", () => {
  it("le gabarit commun pose le logo en tête", () => {
    const html = emailShell("<p>Bonjour</p>");
    expect(html).toContain(`src="cid:${EMAIL_LOGO_CID}"`);
    expect(html.indexOf("cid:")).toBeLessThan(html.indexOf("Bonjour"));
    expect(magicLinkEmail("a@b.fr", "https://x", 15).html).toContain(`cid:${EMAIL_LOGO_CID}`);
  });

  it("joint le PNG quand le gabarit y fait référence", async () => {
    sendMail.mockClear();
    await new MailService(env as never).send({ to: "a@b.fr", subject: "s", text: "t", html: emailShell("x") });
    const att = sendMail.mock.calls[0]?.[0].attachments;
    expect(att).toHaveLength(1);
    expect(att[0]).toMatchObject({ cid: EMAIL_LOGO_CID, contentType: "image/png" });
    // Signature PNG.
    expect((att[0].content as Buffer).subarray(1, 4).toString()).toBe("PNG");
  });

  it("n'ajoute rien aux réponses d'un employé virtuel (sans logo)", async () => {
    sendMail.mockClear();
    await new MailService(env as never).send({ to: "a@b.fr", subject: "s", text: "t", html: "<p>Réponse</p>" });
    expect(sendMail.mock.calls[0]?.[0].attachments).toBeUndefined();
  });

  it("le SVG des documents porte un nom accessible", () => {
    expect(LOGO_SVG).toMatch(/^<svg [^>]*aria-label="Velekya"/);
  });
});
