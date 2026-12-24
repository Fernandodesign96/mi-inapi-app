"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";
import CTAButton from "@/components/ui/CTAButton";
import Toast from "@/components/ui/Toast";
import { useSessionUser } from "@/lib/sessionData";
import {
  CONSULTA_APP_EMAIL,
  CONSULTA_APP_PLAZO_HABILES,
  buildConsultaAppMailto,
} from "@/lib/inapiContact";

const MAX_CHARS = 1500;

export default function ConsultaAppForm() {
  const user = useSessionUser();
  const [consulta, setConsulta] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const trimmed = consulta.trim();
  const canSend = trimmed.length > 0;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!canSend) return;

    window.location.href = buildConsultaAppMailto(trimmed, user);
    setToast("Se abrió tu correo para enviar la consulta a INAPI.");
    setConsulta("");
  };

  return (
    <section
      className="ui-card-mesh rounded-xl border border-border px-4 py-4 space-y-4"
      aria-labelledby="consulta-app-heading"
    >
      {toast && (
        <Toast
          message={toast}
          type="info"
          onDismiss={() => setToast(null)}
        />
      )}

      <div>
        <p className="text-label text-muted">Consulta sobre la app</p>
        <h2
          id="consulta-app-heading"
          className="mt-1 font-slab text-h3 font-medium text-foreground"
        >
          Escribe tu consulta
        </h2>
        <p className="mt-2 text-body-sm text-muted-secondary leading-relaxed">
          Escribe tu consulta con respecto a algún trámite o algún problema con la aplicación, te responderemos en {" "}
          <span className="font-bold text-foreground">
            {CONSULTA_APP_PLAZO_HABILES} días hábiles
          </span>{" "}
          al correo de tu cuenta, desde {CONSULTA_APP_EMAIL}
        </p>
      </div>

      <p className="text-body-xs text-muted-secondary leading-relaxed">
        No necesitas repetir tus datos, esta consulta los autocompleta
        internamente.
      </p>

      <form onSubmit={handleSubmit} className="space-y-3">
        <label htmlFor="consulta-app-texto" className="sr-only">
          Texto de la consulta
        </label>
        <textarea
          id="consulta-app-texto"
          name="consulta"
          rows={5}
          maxLength={MAX_CHARS}
          value={consulta}
          onChange={(e) => setConsulta(e.target.value)}
          placeholder="Describe el tu consulta aquí"
          className="w-full min-h-[140px] rounded-lg border border-border bg-surface px-3 py-3 text-body font-sans text-foreground placeholder:text-muted resize-y focus:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        />
        <p className="text-body-xs text-muted tabular-nums">
          {consulta.length}/{MAX_CHARS}
        </p>
        <CTAButton
          type="submit"
          label="Enviar consulta"
          variant="primary"
          size="md"
          fullWidth
          isDisabled={!canSend}
          icon={<Send size={18} strokeWidth={2.25} aria-hidden />}
        />
      </form>
    </section>
  );
}
