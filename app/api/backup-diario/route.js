// BACKUP AUTOMÁTICO: a Vercel chama este endereço uma vez por dia (veja "crons" no vercel.json).
// Só funciona com a senha CRON_SECRET, que a Vercel manda sozinha; qualquer outra pessoa recebe "não autorizado".
import { NextResponse } from "next/server";
import { criarBackup } from "@/lib/backup";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const segredo = process.env.CRON_SECRET;
  if (!segredo || request.headers.get("authorization") !== `Bearer ${segredo}`) {
    return NextResponse.json({ erro: "Não autorizado" }, { status: 401 });
  }
  const backup = await criarBackup("automatico");
  return NextResponse.json({ ok: true, id: backup.id, criado_em: backup.criado_em });
}
