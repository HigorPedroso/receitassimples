/*
  Warnings:

  - You are about to drop the column `cookingTime` on the `recipes` table. All the data in the column will be lost.
  - You are about to drop the column `imageUrl` on the `recipes` table. All the data in the column will be lost.
  - You are about to drop the column `preparationTime` on the `recipes` table. All the data in the column will be lost.
  - Added the required column `cooking_time` to the `recipes` table without a default value. This is not possible if the table is not empty.
  - Added the required column `preparation_time` to the `recipes` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "recipes" DROP COLUMN "cookingTime",
DROP COLUMN "imageUrl",
DROP COLUMN "preparationTime",
ADD COLUMN     "cooking_time" INTEGER NOT NULL,
ADD COLUMN     "image_url" TEXT,
ADD COLUMN     "preparation_time" INTEGER NOT NULL;
