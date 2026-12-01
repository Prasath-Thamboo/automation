import { describe, expect, it, vi } from "vitest";
import { BillingService } from "./billing.service";

/**
 * CGV « Durée et résiliation » : résiliation en un clic, sans pénalité ni
 * préavis ; le service reste actif jusqu'à la fin de la période déjà payée.
 */

const NOW = new Date("2026-12-01T10:00:00Z");
const LATER = new Date("2026-12-20T00:00:00Z");
const EARLIER = new Date("2026-11-20T00:00:00Z");

type Sub = {
  id: string;
  organizationId: string;
  status: string;
  currentPeriodEnd: Date | null;
  canceledAt: Date | null;
  endsAt: Date | null;
};

function setup(initial: Partial<Sub> = {}) {
  let sub: Sub = {
    id: "sub-1",
    organizationId: "org-1",
    status: "active",
    currentPeriodEnd: LATER,
    canceledAt: null,
    endsAt: null,
    ...initial,
  };
  const row = () => ({
    ...sub,
    formula: "pret-a-l-emploi",
    currency: "eur",
    monthlyCents: 8900,
    setupCents: 0,
    trialEndsAt: null,
  });
  const prisma = {
    subscription: {
      findFirst: vi.fn(async () => (sub.status === "canceled" ? null : row())),
      findUnique: vi.fn(async () => row()),
      findUniqueOrThrow: vi.fn(async () => row()),
      findMany: vi.fn(async () => []),
      update: vi.fn((args: { data: Partial<Sub> }) => {
        sub = { ...sub, ...args.data };
        return Promise.resolve(row());
      }),
    },
    assistant: { updateMany: vi.fn().mockReturnValue("assistant.updateMany") },
    $transaction: vi.fn(async (ops: unknown[]) => Promise.all(ops)),
  };
  const queue = { enqueueBillingJob: vi.fn(), enqueueEmail: vi.fn() };
  const audit = { record: vi.fn() };
  const svc = new BillingService(
    prisma as never,
    {} as never,
    queue as never,
    audit as never,
    {} as never,
    { name: "fake" } as never,
    { VAT_RATE_PCT: 20 } as never,
  );
  const issue = vi.spyOn(svc, "issueInvoice");
  return { svc, prisma, audit, issue, current: () => sub };
}

describe("résiliation", () => {
  it("abonnement payé : le service continue jusqu'à la fin de la période", async () => {
    vi.useFakeTimers({ now: NOW });
    const { svc, prisma, audit, current } = setup();
    const summary = await svc.cancelSubscription("org-1", { actorUserId: "u-1" });

    expect(current()).toMatchObject({ status: "active", canceledAt: NOW, endsAt: LATER });
    expect(summary?.endsAt).toBe(LATER.toISOString());
    expect(prisma.assistant.updateMany).not.toHaveBeenCalled();
    expect(audit.record).toHaveBeenCalledWith(
      expect.objectContaining({ action: "subscription.canceled", actorUserId: "u-1" }),
    );
    vi.useRealTimers();
  });

  it("à l'échéance : aucune facture, contrat terminé, employés mis en pause", async () => {
    vi.useFakeTimers({ now: NOW });
    const { svc, prisma, issue, current } = setup({ canceledAt: EARLIER, endsAt: NOW });
    await svc.runMonthlyBilling("sub-1");

    expect(issue).not.toHaveBeenCalled();
    expect(current().status).toBe("canceled");
    expect(prisma.assistant.updateMany).toHaveBeenCalledWith({
      where: { organizationId: "org-1", state: "au_travail" },
      data: { state: "en_pause", pausedAt: NOW },
    });
    vi.useRealTimers();
  });

  it("job mensuel en avance sur l'échéance : ne termine rien, n'émet rien", async () => {
    vi.useFakeTimers({ now: NOW });
    const { svc, issue, current } = setup({ canceledAt: EARLIER, endsAt: LATER });
    await svc.runMonthlyBilling("sub-1");

    expect(issue).not.toHaveBeenCalled();
    expect(current().status).toBe("active");
    vi.useRealTimers();
  });

  it("période non réglée : le service s'arrête tout de suite", async () => {
    vi.useFakeTimers({ now: NOW });
    const { svc, prisma, current } = setup({ status: "past_due", currentPeriodEnd: EARLIER });
    await svc.cancelSubscription("org-1");

    expect(current()).toMatchObject({ status: "canceled", canceledAt: NOW, endsAt: NOW });
    expect(prisma.assistant.updateMany).toHaveBeenCalled();
    vi.useRealTimers();
  });

  it("suppression du compte : arrêt immédiat même si la période est payée", async () => {
    vi.useFakeTimers({ now: NOW });
    const { svc, current } = setup();
    await svc.cancelSubscription("org-1", { immediate: true });

    expect(current()).toMatchObject({ status: "canceled", endsAt: NOW });
    vi.useRealTimers();
  });

  it("une deuxième résiliation ne repousse pas la date de fin", async () => {
    vi.useFakeTimers({ now: NOW });
    const { svc, prisma, audit } = setup({ canceledAt: EARLIER, endsAt: LATER });
    await svc.cancelSubscription("org-1");

    expect(prisma.subscription.update).not.toHaveBeenCalled();
    expect(audit.record).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it("maintenance : termine les résiliations échues", async () => {
    const { svc, prisma } = setup({ canceledAt: EARLIER, endsAt: EARLIER });
    prisma.subscription.findMany.mockResolvedValueOnce([{ id: "sub-1" }] as never);
    const n = await svc.endDueSubscriptions(NOW);

    expect(n).toBe(1);
    expect(prisma.subscription.findMany).toHaveBeenCalledWith({
      where: { status: { not: "canceled" }, canceledAt: { not: null }, endsAt: { lte: NOW } },
      select: { id: true },
    });
  });
});
