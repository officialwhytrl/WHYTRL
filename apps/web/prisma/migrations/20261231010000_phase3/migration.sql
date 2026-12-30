-- Phase 3: CMS-lite, support tickets, bookings, search aggregates,
-- site settings, account deletion requests.
CREATE TYPE "ContentKind" AS ENUM ('NEWS', 'INSIGHT');
CREATE TYPE "ContentStatus" AS ENUM ('DRAFT', 'PUBLISHED');
CREATE TYPE "TicketStatus" AS ENUM ('OPEN', 'IN_PROGRESS', 'WAITING', 'RESOLVED', 'CLOSED');
CREATE TYPE "TicketPriority" AS ENUM ('LOW', 'NORMAL', 'HIGH', 'URGENT');
CREATE TYPE "BookingStatus" AS ENUM ('REQUESTED', 'CONFIRMED', 'DECLINED', 'DONE', 'CANCELLED');
CREATE TYPE "DeletionStatus" AS ENUM ('REQUESTED', 'DONE', 'REJECTED');

CREATE TABLE "ContentPost" (
  "id" TEXT NOT NULL, "kind" "ContentKind" NOT NULL DEFAULT 'NEWS',
  "slug" TEXT NOT NULL, "titleEn" TEXT NOT NULL, "titleBn" TEXT NOT NULL DEFAULT '',
  "summaryEn" TEXT NOT NULL DEFAULT '', "summaryBn" TEXT NOT NULL DEFAULT '',
  "bodyEn" TEXT NOT NULL DEFAULT '', "bodyBn" TEXT NOT NULL DEFAULT '',
  "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT', "publishAt" TIMESTAMP(3),
  "authorId" TEXT, "revision" INTEGER NOT NULL DEFAULT 1,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "ContentPost_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "ContentPost_slug_key" ON "ContentPost"("slug");
CREATE INDEX "ContentPost_kind_status_publishAt_idx" ON "ContentPost"("kind", "status", "publishAt");
ALTER TABLE "ContentPost" ADD CONSTRAINT "ContentPost_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

CREATE TABLE "ContentRevision" (
  "id" TEXT NOT NULL, "postId" TEXT NOT NULL, "revision" INTEGER NOT NULL,
  "titleEn" TEXT NOT NULL, "bodyEn" TEXT NOT NULL, "editorId" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ContentRevision_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "ContentRevision_postId_revision_idx" ON "ContentRevision"("postId", "revision");
ALTER TABLE "ContentRevision" ADD CONSTRAINT "ContentRevision_postId_fkey" FOREIGN KEY ("postId") REFERENCES "ContentPost"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "SupportTicket" (
  "id" TEXT NOT NULL, "reference" TEXT NOT NULL, "name" TEXT NOT NULL,
  "email" TEXT NOT NULL, "category" TEXT NOT NULL, "subject" TEXT NOT NULL,
  "message" TEXT NOT NULL, "lang" TEXT NOT NULL DEFAULT 'en',
  "status" "TicketStatus" NOT NULL DEFAULT 'OPEN',
  "priority" "TicketPriority" NOT NULL DEFAULT 'NORMAL',
  "replyNote" TEXT, "userId" TEXT, "ipHash" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "SupportTicket_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "SupportTicket_reference_key" ON "SupportTicket"("reference");
CREATE INDEX "SupportTicket_status_priority_createdAt_idx" ON "SupportTicket"("status", "priority", "createdAt");
CREATE INDEX "SupportTicket_email_idx" ON "SupportTicket"("email");
ALTER TABLE "SupportTicket" ADD CONSTRAINT "SupportTicket_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

CREATE TABLE "BookingRequest" (
  "id" TEXT NOT NULL, "name" TEXT NOT NULL, "email" TEXT NOT NULL,
  "topic" TEXT NOT NULL, "preferredAt" TEXT NOT NULL, "message" TEXT NOT NULL,
  "lang" TEXT NOT NULL DEFAULT 'en',
  "status" "BookingStatus" NOT NULL DEFAULT 'REQUESTED',
  "adminNote" TEXT, "ipHash" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "BookingRequest_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "BookingRequest_status_createdAt_idx" ON "BookingRequest"("status", "createdAt");

CREATE TABLE "SearchAggregate" (
  "id" TEXT NOT NULL, "query" TEXT NOT NULL, "count" INTEGER NOT NULL DEFAULT 1,
  "zeroResult" INTEGER NOT NULL DEFAULT 0,
  "lastSeenAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "SearchAggregate_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "SearchAggregate_query_key" ON "SearchAggregate"("query");
CREATE INDEX "SearchAggregate_count_idx" ON "SearchAggregate"("count");

CREATE TABLE "SiteSetting" (
  "key" TEXT NOT NULL, "value" JSONB NOT NULL,
  "updatedAt" TIMESTAMP(3) NOT NULL, "updatedBy" TEXT,
  CONSTRAINT "SiteSetting_pkey" PRIMARY KEY ("key")
);

CREATE TABLE "AccountDeletionRequest" (
  "id" TEXT NOT NULL, "userId" TEXT NOT NULL, "email" TEXT NOT NULL,
  "reason" TEXT, "status" "DeletionStatus" NOT NULL DEFAULT 'REQUESTED',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "AccountDeletionRequest_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "AccountDeletionRequest_status_createdAt_idx" ON "AccountDeletionRequest"("status", "createdAt");
ALTER TABLE "AccountDeletionRequest" ADD CONSTRAINT "AccountDeletionRequest_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
