import { pool } from "@workspace/db";
import { logger } from "./lib/logger";

/**
 * Garante colunas esperadas pelo código (ex.: pull em PC que ainda não rodou o SQL manual).
 */
export async function runStartupMigrations(): Promise<void> {
  await pool.query(
    "ALTER TABLE itens_venda ADD COLUMN IF NOT EXISTS unidades real",
  );
  await pool.query(
    `ALTER TABLE config_fiscal
       ADD COLUMN IF NOT EXISTS serie_homologacao text NOT NULL DEFAULT '1',
       ADD COLUMN IF NOT EXISTS ultimo_numero_homologacao integer NOT NULL DEFAULT 0,
       ADD COLUMN IF NOT EXISTS serie_producao text NOT NULL DEFAULT '1',
       ADD COLUMN IF NOT EXISTS ultimo_numero_producao integer NOT NULL DEFAULT 0`,
  );
  await pool.query(
    "ALTER TABLE nfce_logs ADD COLUMN IF NOT EXISTS numero_nfce integer, ADD COLUMN IF NOT EXISTS serie_nfce text",
  );
  await pool.query(
    "ALTER TABLE vendas ADD COLUMN IF NOT EXISTS cnpj_credenciadora text, ADD COLUMN IF NOT EXISTS codigo_autorizacao text, ADD COLUMN IF NOT EXISTS bandeira_cartao text, ADD COLUMN IF NOT EXISTS tipo_pagamento text",
  );
  logger.info("Migrações de startup OK (itens_venda.unidades + vendas pagamentos Stone)");
}
