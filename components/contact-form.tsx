"use client";

import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { WhatsappIcon } from "@/components/icons";
import { canPrefillWhatsapp, whatsappUrl } from "@/lib/site";

/** Monta a mensagem e abre o WhatsApp. Nada é enviado ou guardado em servidor. */
export function buildMessage(nome: string, cidade: string, assunto: string) {
  return `Olá, Dr. Lucas. Vim pelo site e gostaria de falar sobre um caso.\n\nNome: ${nome.trim()}\nCidade: ${cidade.trim()}\nAssunto: ${assunto.trim()}`;
}

const field =
  "mt-2 w-full rounded-[3px] border border-paper/15 bg-ink/60 px-4 py-3.5 text-[1rem] text-paper placeholder:text-mute/60 transition-colors hover:border-paper/25 focus:border-bronze focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function ContactForm() {
  const [status, setStatus] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = buildMessage(String(data.get("nome")), String(data.get("cidade")), String(data.get("assunto")));

    if (!canPrefillWhatsapp) {
      // Sem número configurado o link do WhatsApp não aceita texto: copiamos a mensagem para colar.
      navigator.clipboard?.writeText(text).catch(() => {});
      setStatus("Mensagem copiada. Cole na conversa do WhatsApp que acabou de abrir.");
    } else {
      setStatus("Abrindo o WhatsApp com a sua mensagem…");
    }
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="glass rounded-[4px] p-6 sm:p-8" aria-describedby="form-aviso">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-[0.85rem] font-medium text-paper/85">
          Nome
          <input name="nome" required minLength={2} maxLength={80} autoComplete="name" className={field} />
        </label>
        <label className="block text-[0.85rem] font-medium text-paper/85">
          Cidade
          <input
            name="cidade"
            required
            minLength={2}
            maxLength={80}
            autoComplete="address-level2"
            className={field}
          />
        </label>
      </div>
      <label className="mt-5 block text-[0.85rem] font-medium text-paper/85">
        Assunto, em poucas palavras
        <textarea
          name="assunto"
          required
          minLength={3}
          maxLength={300}
          rows={3}
          placeholder="Ex.: recebi uma intimação da delegacia"
          className={`${field} resize-none`}
        />
      </label>
      <button type="submit" className={buttonVariants({ variant: "bronze", size: "xl", className: "mt-6 w-full" })}>
        <WhatsappIcon />
        Enviar pelo WhatsApp
      </button>
      <p id="form-aviso" className="mt-4 text-[0.78rem] leading-relaxed text-mute">
        Os dados não são armazenados neste site: o formulário apenas monta a mensagem e abre o WhatsApp. Evite
        enviar detalhes sensíveis antes do primeiro contato.
      </p>
      <p role="status" aria-live="polite" className="mt-2 text-[0.85rem] text-bronze-soft empty:hidden">
        {status}
      </p>
    </form>
  );
}
