// Gerado a partir da logo original (image/Captura de tela 2026-11-25 233458.png), redesenhada em vetor:
// mesmas proporções medidas no pixel, com simetria e pesos de traço corrigidos. Coordenadas no espaço da captura (248x87).
// data-p e --i são ganchos da animação do preloader (globals.css, bloco "Logo animada").
import { cn } from "@/lib/utils";

export function LogoMark({
  id,
  className,
  animated = false,
  title = "Lucas Lustosa, advogado",
}: {
  /** Prefixo único por instância (o clipPath precisa de id próprio na página). */
  id: string;
  className?: string;
  animated?: boolean;
  title?: string | null;
}) {
  const clip = `${id}-clip`;
  return (
    <svg
      viewBox="4 7 230 78"
      fill="currentColor"
      className={cn(animated && "logo-anim", className)}
      {...(title
        ? { role: "img", "aria-label": title }
        : { "aria-hidden": true })}
    >
      <defs>
        <clipPath id={clip}>
          <rect x="60" y="11" width="180" height="24" />
          <rect x="60" y="42" width="180" height="24" />
          <rect x="60" y="73" width="180" height="6.6" />
        </clipPath>
      </defs>
      <g data-p="mono">
        <g data-p="bar-t">
          <path d="M5.5,9.9 Q6.5,9.1 8,9.1 H68 Q69.5,9.1 70.5,9.9 Q69.5,10.6 68,10.6 H8 Q6.5,10.6 5.5,9.9 Z" />
        </g>
        <g data-p="bar-b">
          <path d="M5.5,81.8 Q6.5,81 8,81 H68 Q69.5,81 70.5,81.8 Q69.5,82.5 68,82.5 H8 Q6.5,82.5 5.5,81.8 Z" />
        </g>
        <g data-p="stem-l">
          <path d="M7.1,10.6 Q10.3,10.6 10.3,13.8 V77.8 Q10.3,81 7.1,81 H19.6 Q17.6,81 17.6,79 V12.6 Q17.6,10.6 19.6,10.6 Z" />
        </g>
        <g data-p="stem-r">
          <path d="M68.9,10.6 Q65.7,10.6 65.7,13.8 V77.8 Q65.7,81 68.9,81 H56.4 Q58.4,81 58.4,79 V12.6 Q58.4,10.6 56.4,10.6 Z" />
        </g>
        <g data-p="beak-t">
          <path d="M23.6,10.6 H36.6 C29.4,11.9 24.4,16.8 22.7,24.4 C23,19.5 23.3,14.7 23.6,10.6 Z" />
        </g>
        <g data-p="beak-b">
          <path
            d="M23.6,10.6 H36.6 C29.4,11.9 24.4,16.8 22.7,24.4 C23,19.5 23.3,14.7 23.6,10.6 Z"
            transform="rotate(180 38 45.8)"
          />
        </g>
        <g data-p="sword">
          <circle cx="38" cy="22.6" r="1.9" />
          <path d="M36.1,25 H39.9 V69 L38,72.6 L36.1,69 Z" />
        </g>
        <g data-p="balance">
          <g data-p="beam">
            <path d="M25,29.6 Q38,23.4 51,29.6 Q38,27.2 25,29.6 Z" />
            <path
              d="M25,29.6 Q38,24.6 51,29.6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <circle cx="25.1" cy="28.3" r="0.95" />
            <circle cx="50.9" cy="28.3" r="0.95" />
          </g>
          <g data-p="pan-l">
            <path
              d="M27.7,29 L21.3,40.4 M27.7,29 L34.1,40.4"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.7"
            />
            <path d="M21,40.2 H34.4 A6.7,5.6 0 0 1 21,40.2 Z" />
          </g>
          <g data-p="pan-r">
            <path
              d="M48.3,29 L41.9,40.4 M48.3,29 L54.7,40.4"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.7"
            />
            <path d="M41.6,40.2 H55 A6.7,5.6 0 0 1 41.6,40.2 Z" />
          </g>
        </g>
      </g>
      <g
        data-p="name"
        clipPath={`url(#${clip})`}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.1}
        strokeMiterlimit={6}
      >
        <g style={{ "--i": 0 } as React.CSSProperties}>
          <path d="M76.05,10 V33.95 H89" pathLength={1} />
        </g>
        <g style={{ "--i": 1 } as React.CSSProperties}>
          <path
            d="M93.05,10 V26.5 A7.45,7.45 0 0 0 107.95,26.5 V10"
            pathLength={1}
          />
        </g>
        <g style={{ "--i": 2 } as React.CSSProperties}>
          <path
            d="M137.39,17.36 A10.95,10.95 0 1 0 137.39,28.64"
            pathLength={1}
          />
        </g>
        <g style={{ "--i": 3 } as React.CSSProperties}>
          <path d="M140.94,37 L151.2,13.89 L161.46,37" pathLength={1} />
          <path d="M145.13,27.56 H157.27" pathLength={1} />
        </g>
        <g style={{ "--i": 4 } as React.CSSProperties}>
          <path
            d="M180.8,16.43 C179.46,13.36 176.48,12.05 173.5,12.05 C169.03,12.05 166.65,14.24 166.65,17.31 C166.65,21.03 169.78,22.12 173.5,22.78 C177.97,23.66 180.95,24.97 180.95,28.69 C180.95,31.98 177.67,33.95 173.5,33.95 C169.33,33.95 166.94,32.2 165.75,29.13"
            pathLength={1}
          />
        </g>
        <g style={{ "--i": 5 } as React.CSSProperties}>
          <path d="M76.05,41 V64.95 H89" pathLength={1} />
        </g>
        <g style={{ "--i": 6 } as React.CSSProperties}>
          <path
            d="M93.05,41 V57.5 A7.45,7.45 0 0 0 107.95,57.5 V41"
            pathLength={1}
          />
        </g>
        <g style={{ "--i": 7 } as React.CSSProperties}>
          <path
            d="M131.79,47.43 C130.36,44.36 127.18,43.05 124,43.05 C119.23,43.05 116.69,45.24 116.69,48.31 C116.69,52.03 120.03,53.12 124,53.78 C128.77,54.66 131.95,55.97 131.95,59.69 C131.95,62.98 128.45,64.95 124,64.95 C119.55,64.95 117,63.2 115.73,60.13"
            pathLength={1}
          />
        </g>
        <g style={{ "--i": 8 } as React.CSSProperties}>
          <path d="M135,43.05 H154" pathLength={1} />
          <path d="M144.5,43.05 V67" pathLength={1} />
        </g>
        <g style={{ "--i": 9 } as React.CSSProperties}>
          <path
            d="M156.05,54 A11.45,10.95 0 1 0 178.95,54 A11.45,10.95 0 1 0 156.05,54"
            pathLength={1}
          />
        </g>
        <g style={{ "--i": 10 } as React.CSSProperties}>
          <path
            d="M200.8,47.43 C199.46,44.36 196.48,43.05 193.5,43.05 C189.03,43.05 186.65,45.24 186.65,48.31 C186.65,52.03 189.78,53.12 193.5,53.78 C197.97,54.66 200.95,55.97 200.95,59.69 C200.95,62.98 197.67,64.95 193.5,64.95 C189.33,64.95 186.94,63.2 185.75,60.13"
            pathLength={1}
          />
        </g>
        <g style={{ "--i": 11 } as React.CSSProperties}>
          <path d="M204.94,68 L215.2,44.89 L225.46,68" pathLength={1} />
          <path d="M209.13,58.56 H221.27" pathLength={1} />
        </g>
      </g>
      <g
        data-p="role"
        clipPath={`url(#${clip})`}
        fill="none"
        stroke="currentColor"
        strokeWidth={0.78}
        strokeMiterlimit={6}
      >
        <g style={{ "--i": 0 } as React.CSSProperties}>
          <path d="M74.63,81.6 L77.5,74.3 L80.37,81.6" pathLength={1} />
          <path d="M76.3,77.36 H78.7" pathLength={1} />
        </g>
        <g style={{ "--i": 1 } as React.CSSProperties}>
          <path
            d="M96.39,73.39 H97.5 A2.91,2.91 0 0 1 97.5,79.21 H96.39 Z"
            pathLength={1}
          />
        </g>
        <g style={{ "--i": 2 } as React.CSSProperties}>
          <path d="M117,72 L119.7,78.61 L122.4,72" pathLength={1} />
        </g>
        <g style={{ "--i": 3 } as React.CSSProperties}>
          <path
            d="M138.39,76.3 A2.91,2.91 0 1 0 144.21,76.3 A2.91,2.91 0 1 0 138.39,76.3"
            pathLength={1}
          />
        </g>
        <g style={{ "--i": 4 } as React.CSSProperties}>
          <path
            d="M164.53,74.43 A2.91,2.91 0 1 0 165.21,76.5 H162.5"
            pathLength={1}
          />
        </g>
        <g style={{ "--i": 5 } as React.CSSProperties}>
          <path d="M179.63,81.6 L182.5,74.3 L185.37,81.6" pathLength={1} />
          <path d="M181.3,77.36 H183.7" pathLength={1} />
        </g>
        <g style={{ "--i": 6 } as React.CSSProperties}>
          <path
            d="M201.39,73.39 H202.5 A2.91,2.91 0 0 1 202.5,79.21 H201.39 Z"
            pathLength={1}
          />
        </g>
        <g style={{ "--i": 7 } as React.CSSProperties}>
          <path
            d="M222.39,76.3 A2.91,2.91 0 1 0 228.21,76.3 A2.91,2.91 0 1 0 222.39,76.3"
            pathLength={1}
          />
        </g>
      </g>
    </svg>
  );
}
