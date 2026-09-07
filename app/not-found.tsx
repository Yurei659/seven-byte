import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] items-center overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.14),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-40" />
      <Container className="relative py-24 text-center">
        <p className="font-display text-xs tracking-[0.32em] text-cyan">404</p>
        <h1 className="mt-5 font-jp text-3xl font-medium tracking-tight sm:text-4xl">
          ページが見つかりませんでした。
        </h1>
        <p className="mx-auto mt-5 max-w-md font-jp text-sm leading-relaxed text-muted sm:text-base">
          お探しのページは移動または削除された可能性があります。
          Seven Byteのトップページから、サービスやお問い合わせへお進みください。
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/">トップへ戻る</Button>
          <Button href="/#contact" variant="secondary">
            お問い合わせ
          </Button>
        </div>
        <p className="mt-10 font-display text-[11px] tracking-[0.2em] text-muted">
          <Link href="/" className="transition-colors hover:text-foreground">
            SEVEN BYTE
          </Link>
        </p>
      </Container>
    </main>
  );
}
