-- Résiliation à la fin de la période payée + purge 30 jours après (CGV).
ALTER TABLE "subscriptions" ADD COLUMN "endsAt" TIMESTAMPTZ(6);

-- Abonnements déjà résiliés : le service s'est arrêté à la résiliation.
UPDATE "subscriptions" SET "endsAt" = "canceledAt" WHERE "status" = 'canceled' AND "canceledAt" IS NOT NULL;

CREATE INDEX "subscriptions_endsAt_idx" ON "subscriptions"("endsAt");
