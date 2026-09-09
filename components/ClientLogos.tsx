import { CLIENTS, type Client } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionReveal } from "@/components/ui/SectionReveal";

function ClientMark({ client }: { client: Client }) {
  return (
    <div className="group flex min-h-20 items-center justify-center border-b border-white/8 px-4 py-6 sm:min-h-24">
      {client.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={client.logo}
          alt={`${client.name} ロゴ`}
          className="max-h-8 max-w-32 opacity-50 grayscale transition-opacity duration-300 group-hover:opacity-80 sm:max-h-9 sm:max-w-36"
        />
      ) : (
        <span className="font-display text-xs tracking-[0.16em] text-muted/55">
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
      className="relative overflow-hidden py-20 sm:py-28"
      aria-labelledby="clients-title"
    >
      <Container className="relative">
        <SectionLabel number="05" label="CLIENTS" />
        <SectionReveal>
          <p className="font-display text-[10px] tracking-[0.28em] text-muted/70">
            TRUSTED BY
          </p>
          <h2
            id="clients-title"
            className="mt-3 max-w-2xl font-jp text-2xl leading-tight font-medium tracking-tight text-foreground sm:text-3xl"
          >
            パートナー企業
          </h2>
        </SectionReveal>

        {hasClients ? (
          <div className="mt-10 grid border-t border-white/8 sm:grid-cols-2 lg:grid-cols-3">
            {CLIENTS.map((client) => (
              <ClientMark key={client.name} client={client} />
            ))}
          </div>
        ) : (
          <SectionReveal delay={0.08} className="mt-8">
            <div className="border-y border-white/8 py-7">
              <p className="font-jp text-sm text-muted">
                掲載許可をいただいた企業から順次ご紹介します。
              </p>
              {/* Reserved slot architecture for future real clients */}
              <div
                className="mt-6 flex gap-8 opacity-20"
                aria-hidden
              >
                <span className="h-px w-16 bg-muted" />
                <span className="h-px w-20 bg-muted" />
                <span className="h-px w-12 bg-muted" />
              </div>
            </div>
          </SectionReveal>
        )}
      </Container>
    </section>
  );
}
