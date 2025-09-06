-- CreateTable
CREATE TABLE "public"."NewsTemplate" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "template" JSONB NOT NULL,
    "createdBy" TEXT,
    "isDefault" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "NewsTemplate_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "NewsTemplate_slug_key" ON "public"."NewsTemplate"("slug");

-- AddForeignKey
ALTER TABLE "public"."RawShortArticle" ADD CONSTRAINT "RawShortArticle_templateId_fkey" FOREIGN KEY ("templateId") REFERENCES "public"."NewsTemplate"("id") ON DELETE SET NULL ON UPDATE CASCADE;
