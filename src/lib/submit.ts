/**
 * Envoi des formulaires vers les endpoints PHP hébergés sur LWS.
 *
 * Le site est exporté en statique : il n'y a pas de route API Next.js.
 * C'est Apache qui exécute /api/contact.php et /api/recrutement.php.
 */

export type SubmitResult =
  | { ok: true }
  | { ok: false; message: string };

const GENERIC_ERROR =
  "L'envoi a échoué. Vérifiez votre connexion et réessayez, ou écrivez-nous directement par e-mail.";

export async function submitForm(
  endpoint: string,
  values: Record<string, unknown>,
  mountedAt: number,
): Promise<SubmitResult> {
  if (!endpoint) {
    return { ok: false, message: GENERIC_ERROR };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      // `_ts` permet au serveur d'écarter les robots qui postent instantanément.
      body: JSON.stringify({ ...values, _ts: mountedAt }),
    });

    // Réponse non-JSON (page d'erreur Apache, PHP absent…) : on ne casse pas.
    let data: { ok?: boolean; error?: string } = {};
    try {
      data = await res.json();
    } catch {
      /* on retombe sur le statut HTTP ci-dessous */
    }

    if (res.ok && data.ok) {
      return { ok: true };
    }

    return { ok: false, message: data.error || GENERIC_ERROR };
  } catch {
    return { ok: false, message: GENERIC_ERROR };
  }
}
