import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SectionHeading } from "@/components/brand";
import { ContactForm } from "@/components/contact-form";
import { InstagramIcon, WhatsappIcon } from "@/components/icons";
import { addressLine, mapsQuery, site, whatsappUrl } from "@/lib/site";

const linkCls = "inline-block py-1.5 text-paper underline decoration-paper/25 underline-offset-4 transition-colors hover:text-bronze-soft hover:decoration-bronze";

export function Contato() {
  return (
    <section id="contato" aria-labelledby="contato-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="contato-title"
          eyebrow="Contato e localização"
          title="Fale com o escritório."
          intro="Atendimento presencial em Governador Valadares/MG e online em todo o Brasil."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div data-reveal className="space-y-8">
            <ul className="space-y-5 text-[1rem]">
              <li className="flex gap-4">
                <WhatsappIcon className="mt-0.5 size-5 shrink-0 text-bronze" />
                <div>
                  <p className="text-[0.75rem] tracking-[0.2em] text-mute uppercase">WhatsApp</p>
                  <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={linkCls}>
                    Enviar mensagem
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-bronze" />
                <div>
                  <p className="text-[0.75rem] tracking-[0.2em] text-mute uppercase">Escritório</p>
                  <address className="not-italic">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkCls}
                    >
                      {addressLine}
                      <span className="sr-only"> (abre no Google Maps)</span>
                    </a>
                  </address>
                </div>
              </li>
              <li className="flex gap-4">
                <InstagramIcon className="mt-0.5 size-5 shrink-0 text-bronze" />
                <div>
                  <p className="text-[0.75rem] tracking-[0.2em] text-mute uppercase">Instagram</p>
                  <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className={linkCls}>
                    {site.instagram.handle}
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </div>
              </li>
              {/* TODO: e-mail profissional e telefone fixo ainda não informados. Preencher em lib/site.ts. */}
              <li className="flex gap-4">
                <Mail aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-bronze" />
                <div>
                  <p className="text-[0.75rem] tracking-[0.2em] text-mute uppercase">E-mail</p>
                  {site.email ? (
                    <a href={`mailto:${site.email}`} className={linkCls}>
                      {site.email}
                    </a>
                  ) : (
                    <p className="text-mute">[e-mail a definir]</p>
                  )}
                </div>
              </li>
              <li className="flex gap-4">
                <Phone aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-bronze" />
                <div>
                  <p className="text-[0.75rem] tracking-[0.2em] text-mute uppercase">Telefone</p>
                  {site.phone ? (
                    <a href={`tel:${site.phone.replace(/\D/g, "")}`} className={linkCls}>
                      {site.phone}
                    </a>
                  ) : (
                    <p className="text-mute">[telefone a definir]</p>
                  )}
                </div>
              </li>
              <li className="flex gap-4">
                <Clock aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-bronze" />
                <div>
                  <p className="text-[0.75rem] tracking-[0.2em] text-mute uppercase">Atendimento</p>
                  {/* TODO: confirmar horário de atendimento do escritório. */}
                  <p className="text-paper/85">Presencial com horário agendado · Online em todo o Brasil</p>
                </div>
              </li>
            </ul>

            <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] border border-paper/[0.08] bg-ink-3">
              <iframe
                title={`Mapa: ${addressLine}`}
                src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full grayscale invert-[0.92] hue-rotate-180 contrast-[0.9]"
              />
            </div>
          </div>

          <div data-reveal>
            <h3 className="mb-6 font-serif text-[1.9rem] leading-tight text-paper">
              Envie uma mensagem rápida
            </h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
