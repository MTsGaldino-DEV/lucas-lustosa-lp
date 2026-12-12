import { buttonVariants } from "@/components/ui/button";
import { WhatsappIcon } from "@/components/icons";
import { LogoMark } from "@/components/logo";
import { whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Logo oficial em SVG (components/logo.tsx). `id` precisa ser único na página. */
export function Logo({ id, className }: { id: string; className?: string }) {
  return <LogoMark id={id} className={cn("block h-11 w-auto text-paper", className)} />;
}

export function WhatsappButton({
  children = "Falar com o Lucas no WhatsApp",
  message,
  variant = "bronze",
  className,
}: {
  children?: React.ReactNode;
  message?: string;
  variant?: "bronze" | "line";
  className?: string;
}) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonVariants({ variant, size: "xl", className })}
    >
      <WhatsappIcon />
      {children}
      <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
    </a>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
  className,
}: {
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <p className="eyebrow" data-reveal>
        {eyebrow}
      </p>
      <h2
        id={id}
        data-split
        className="mt-5 font-serif text-[clamp(2.4rem,5.2vw,4.4rem)] leading-[1.02] font-normal tracking-[-0.01em] text-paper"
      >
        {title}
      </h2>
      {intro && (
        <p data-reveal className="mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-mute">
          {intro}
        </p>
      )}
    </div>
  );
}
