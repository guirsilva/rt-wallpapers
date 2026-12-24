import { getCloudflareContext } from "@opennextjs/cloudflare";
import { Resend } from "resend";
import { coerceValues, hasErrors, validateAll } from "@/lib/quote";
import { buildQuoteEmail } from "@/lib/quote-email";

type Env = { RESEND_API_KEY?: string; QUOTE_FROM?: string; QUOTE_TO?: string };

const DEFAULT_TO = "rt.wallpapers01@gmail.com";
/**
 * O domínio do remetente precisa estar verificado no Resend. Sem domínio
 * próprio, o remetente de teste do Resend só entrega para o dono da conta.
 */
const DEFAULT_FROM = "RT Wallpapers <onboarding@resend.dev>";

/** Em produção vem dos secrets do Worker; no `next dev`, do `.dev.vars`. */
async function getEnv(): Promise<Env> {
  if (process.env.RESEND_API_KEY) return process.env as Env;
  try {
    const { env } = await getCloudflareContext({ async: true });
    return env as Env;
  } catch {
    // fora do runtime da Cloudflare (ex.: `next start`) não há contexto
    return {};
  }
}

/** Tempo de "envio" simulado, para a tela de carregamento aparecer. */
const SIMULATED_DELAY_MS = 900;

/** Recebe o pedido de orçamento, valida de novo e envia por e-mail (Resend). */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // campo-isca: pessoas não o veem; robôs costumam preenchê-lo
  if (
    body &&
    typeof body === "object" &&
    typeof (body as { website?: unknown }).website === "string" &&
    (body as { website: string }).website !== ""
  ) {
    return Response.json({ ok: true });
  }

  const values = coerceValues(body);
  if (!values || hasErrors(validateAll(values))) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const env = await getEnv();

  // SIMULAÇÃO: enquanto o Resend não estiver configurado, o pedido é
  // validado normalmente e a resposta é de sucesso, sem enviar e-mail.
  // Basta cadastrar RESEND_API_KEY para o envio real passar a valer.
  if (!env.RESEND_API_KEY) {
    await new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS));
    console.info("Pedido de orçamento recebido (envio simulado, sem Resend).");
    return Response.json({ ok: true, simulated: true });
  }

  try {
    const { error } = await new Resend(env.RESEND_API_KEY).emails.send({
      ...buildQuoteEmail(values),
      from: env.QUOTE_FROM || DEFAULT_FROM,
      to: env.QUOTE_TO || DEFAULT_TO,
    });
    if (error) throw new Error(`${error.name}: ${error.message}`);
  } catch (error) {
    // só o motivo da falha: os dados da pessoa não vão para o log
    console.error("Falha ao enviar pedido de orçamento:", error);
    return Response.json({ ok: false }, { status: 502 });
  }

  return Response.json({ ok: true });
}
