import { CLIENTS, type Client } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionReveal } from "@/components/ui/SectionReveal";

function ClientMark({ client }: { client: Client }) {
  return (
    <div className="group flex min-h-24 items-center justify-center border-b border-r border-white/8 p-5 transition-colors hover:bg-white/[0.025]">
      {client.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={client.logo}
          alt={`${client.name} ロゴ`}
          className="max-h-9 max-w-36 opacity-55 grayscale transition-all duration-300 group-hover:scale-[1.02] group-hover:opacity-85"
        />
      ) : (
        <span className="font-display text-xs tracking-[0.16em] text-muted/60">
          {client.name}
        </span>
      )}
    </div>
  );
}

export function ClientLogos() {
  const hasClients = CLIENTS.length > 0;

  return (
    <section
      id="clients"
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="clients-title"
    >
      <Container className="relative">
        <SectionLabel number="05" label="CLIENTS" />
        <SectionReveal>
          <p className="font-display text-[10px] tracking-[0.28em] text-cyan">TRUSTED BY</p>
          <h2
            id="clients-title"
            className="mt-4 max-w-3xl font-jp text-3xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem]"
          >
            私たちのテクノロジーを選んだ企業
          </h2>
          <p className="mt-5 max-w-2xl font-jp text-sm leading-relaxed text-muted sm:text-base">
            さまざまな企業の課題に寄り添い、AI・自動化・システム開発でビジネスの成長を支援します。
          </p>
        </SectionReveal>

        {hasClients ? (
          <div className="mt-12 grid overflow-hidden border-l border-t border-white/8 sm:grid-cols-2 lg:grid-cols-3">
            {CLIENTS.map((client) => (
              <ClientMark key={client.name} client={client} />
            ))}
          </div>
        ) : (
          <SectionReveal delay={0.1} className="mt-12">
            <div className="border-y border-white/8 py-10 text-center">
              <p className="font-jp text-sm text-muted">
                クライアントロゴは、掲載許可をいただいた企業から順次ご紹介します。
              </p>
            </div>
          </SectionReveal>
        )}
      </Container>
    </section>
  );
}
