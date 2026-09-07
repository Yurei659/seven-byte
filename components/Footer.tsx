import { NAV_LINKS, SITE } from "@/lib/constants";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <a
              href="#home"
              className="font-display text-sm tracking-[0.26em] text-foreground transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
            >
              SEVEN BYTE
            </a>
            <p className="mt-3 max-w-xs font-jp text-sm leading-relaxed text-muted">
              {SITE.slogan}
            </p>
          </div>

          <nav aria-label="フッターナビゲーション" className="flex flex-wrap gap-x-6 gap-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-display text-[11px] tracking-[0.16em] text-muted transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/5 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-[11px] tracking-[0.16em] text-muted">
            © Seven Byte
          </p>
          <p className="font-jp text-xs text-muted/70">{SITE.description}</p>
        </div>
      </Container>
    </footer>
  );
}
