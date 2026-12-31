-- Phase 4: developer API keys, signed webhooks (outbox), admin
-- notifications, TOTP two-factor credentials, career/partner applications.
CREATE TYPE "WebhookDeliveryStatus" AS ENUM ('PENDING', 'DELIVERED', 'FAILED');
CREATE TYPE "ApplicationKind" AS ENUM ('CAREER', 'PARTNER');
CREATE TYPE "ApplicationStatus" AS ENUM ('NEW', 'REVIEWING', 'CONTACTED', 'CLOSED', 'SPAM');

CREATE TABLE "ApiKey" (
  "id" TEXT NOT NULL, "userId" TEXT NOT NULL, "name" TEXT NOT NULL,
  "prefix" TEXT NOT NULL, "last4" TEXT NOT NULL, "keyHash" TEXT NOT NULL,
  "scopes" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "usageCount" INTEGER NOT NULL DEFAULT 0, "lastUsedAt" TIMESTAMP(3),
  "revokedAt" TIMESTAMP(3), "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ApiKey_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "ApiKey_keyHash_key" ON "ApiKey"("keyHash");
CREATE INDEX "ApiKey_userId_revokedAt_idx" ON "ApiKey"("userId", "revokedAt");
CREATE INDEX "ApiKey_createdAt_idx" ON "ApiKey"("createdAt");
ALTER TABLE "ApiKey" ADD CONSTRAINT "ApiKey_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "WebhookEndpoint" (
  "id" TEXT NOT NULL, "name" TEXT NOT NULL DEFAULT '', "url" TEXT NOT NULL,
  "events" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "secretEnc" TEXT NOT NULL, "active" BOOLEAN NOT NULL DEFAULT true,
  "createdById" TEXT, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "WebhookEndpoint_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "WebhookEndpoint_active_idx" ON "WebhookEndpoint"("active");

CREATE TABLE "WebhookDelivery" (
  "id" TEXT NOT NULL, "endpointId" TEXT NOT NULL, "event" TEXT NOT NULL,
  "payload" JSONB NOT NULL,
  "status" "WebhookDeliveryStatus" NOT NULL DEFAULT 'PENDING',
  "attempts" INTEGER NOT NULL DEFAULT 0,
  "nextAttemptAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "lastStatusCode" INTEGER, "lastError" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "deliveredAt" TIMESTAMP(3),
  CONSTRAINT "WebhookDelivery_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "WebhookDelivery_status_nextAttemptAt_idx" ON "WebhookDelivery"("status", "nextAttemptAt");
CREATE INDEX "WebhookDelivery_endpointId_createdAt_idx" ON "WebhookDelivery"("endpointId", "createdAt");
ALTER TABLE "WebhookDelivery" ADD CONSTRAINT "WebhookDelivery_endpointId_fkey" FOREIGN KEY ("endpointId") REFERENCES "WebhookEndpoint"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "AdminNotification" (
  "id" TEXT NOT NULL, "type" TEXT NOT NULL, "title" TEXT NOT NULL,
  "body" TEXT NOT NULL DEFAULT '', "href" TEXT NOT NULL DEFAULT '/admin',
  "entityId" TEXT, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AdminNotification_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "AdminNotification_createdAt_idx" ON "AdminNotification"("createdAt");
CREATE INDEX "AdminNotification_type_createdAt_idx" ON "AdminNotification"("type", "createdAt");

CREATE TABLE "AdminNotificationRead" (
  "id" TEXT NOT NULL, "notificationId" TEXT NOT NULL, "userId" TEXT NOT NULL,
  "readAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AdminNotificationRead_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "AdminNotificationRead_notificationId_userId_key" ON "AdminNotificationRead"("notificationId", "userId");
CREATE INDEX "AdminNotificationRead_userId_idx" ON "AdminNotificationRead"("userId");
ALTER TABLE "AdminNotificationRead" ADD CONSTRAINT "AdminNotificationRead_notificationId_fkey" FOREIGN KEY ("notificationId") REFERENCES "AdminNotification"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "AdminNotificationRead" ADD CONSTRAINT "AdminNotificationRead_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "TotpCredential" (
  "id" TEXT NOT NULL, "userId" TEXT NOT NULL, "secretEnc" TEXT NOT NULL,
  "enabledAt" TIMESTAMP(3),
  "recoveryCodeHashes" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "TotpCredential_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "TotpCredential_userId_key" ON "TotpCredential"("userId");
ALTER TABLE "TotpCredential" ADD CONSTRAINT "TotpCredential_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "Application" (
  "id" TEXT NOT NULL, "kind" "ApplicationKind" NOT NULL, "name" TEXT NOT NULL,
  "email" TEXT NOT NULL, "area" TEXT NOT NULL, "message" TEXT NOT NULL,
  "portfolioUrl" TEXT, "lang" TEXT NOT NULL DEFAULT 'en',
  "status" "ApplicationStatus" NOT NULL DEFAULT 'NEW', "adminNote" TEXT,
  "ipHash" TEXT, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Application_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "Application_kind_status_createdAt_idx" ON "Application"("kind", "status", "createdAt");
CREATE INDEX "Application_createdAt_idx" ON "Application"("createdAt");
