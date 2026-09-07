import { NAV_LINKS, SITE } from "@/lib/constants";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-sm tracking-[0.28em] text-foreground">SEVEN BYTE</p>
            <p className="mt-3 font-jp text-sm text-muted">{SITE.category}</p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-display text-[11px] tracking-[0.2em] text-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-white/5 pt-6">
          <p className="font-display text-[11px] tracking-[0.16em] text-muted">
            © Seven Byte
          </p>
          <p className="font-display text-[10px] tracking-[0.24em] text-muted/70">
            TECHNOLOGY & INNOVATION
          </p>
        </div>
      </Container>
    </footer>
  );
}
