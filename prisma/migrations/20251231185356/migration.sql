/*
  Warnings:

  - You are about to drop the column `descrição` on the `Transacao` table. All the data in the column will be lost.
  - You are about to alter the column `valor` on the `Transacao` table. The data in that column could be lost. The data in that column will be cast from `Float` to `Decimal`.
  - Added the required column `descricao` to the `Transacao` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tipo` to the `Transacao` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Transacao" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "valor" DECIMAL NOT NULL,
    "data" DATETIME NOT NULL,
    "descricao" TEXT NOT NULL,
    "tipo" TEXT NOT NULL
);
INSERT INTO "new_Transacao" ("data", "id", "valor") SELECT "data", "id", "valor" FROM "Transacao";
DROP TABLE "Transacao";
ALTER TABLE "new_Transacao" RENAME TO "Transacao";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
