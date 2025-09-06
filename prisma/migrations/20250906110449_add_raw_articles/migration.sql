/*
  Warnings:

  - You are about to drop the `Article` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ArticleCategory` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ArticleHistory` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Comment` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Like` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "public"."RawArticleStatus" AS ENUM ('DRAFT', 'SUBMITTED', 'APPROVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "public"."MediaType" AS ENUM ('IMAGE', 'VIDEO');

-- CreateEnum
CREATE TYPE "public"."MediaProvider" AS ENUM ('YOUTUBE', 'S3');

-- DropForeignKey
ALTER TABLE "public"."Article" DROP CONSTRAINT "Article_authorId_fkey";

-- DropForeignKey
ALTER TABLE "public"."ArticleCategory" DROP CONSTRAINT "ArticleCategory_articleId_fkey";

-- DropForeignKey
ALTER TABLE "public"."ArticleCategory" DROP CONSTRAINT "ArticleCategory_categoryId_fkey";

-- DropForeignKey
ALTER TABLE "public"."ArticleHistory" DROP CONSTRAINT "ArticleHistory_articleId_fkey";

-- DropForeignKey
ALTER TABLE "public"."ArticleHistory" DROP CONSTRAINT "ArticleHistory_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Comment" DROP CONSTRAINT "Comment_articleId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Comment" DROP CONSTRAINT "Comment_parentId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Like" DROP CONSTRAINT "Like_articleId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Like" DROP CONSTRAINT "Like_userId_fkey";

-- DropTable
DROP TABLE "public"."Article";

-- DropTable
DROP TABLE "public"."ArticleCategory";

-- DropTable
DROP TABLE "public"."ArticleHistory";

-- DropTable
DROP TABLE "public"."Comment";

-- DropTable
DROP TABLE "public"."Like";

-- CreateTable
CREATE TABLE "public"."RawShortArticle" (
    "id" TEXT NOT NULL,
    "reporterId" TEXT NOT NULL,
    "categoryIds" JSONB NOT NULL,
    "rawNewsBlock" JSONB NOT NULL,
    "location" JSONB NOT NULL,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "status" "public"."RawArticleStatus" NOT NULL DEFAULT 'DRAFT',
    "templateId" TEXT,
    "newsTemplate" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "RawShortArticle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."RawShortArticleMedia" (
    "id" TEXT NOT NULL,
    "type" "public"."MediaType" NOT NULL,
    "provider" "public"."MediaProvider" NOT NULL,
    "url" TEXT NOT NULL,
    "format" TEXT NOT NULL,
    "metaData" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RawShortArticleMedia_pkey" PRIMARY KEY ("id")
);
