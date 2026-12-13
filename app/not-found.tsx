import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] items-center justify-center bg-background px-6 text-foreground">
      <div className="max-w-md text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-primary">404</p>
        <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
          ページが見つかりませんでした。
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          お探しのページは移動または削除された可能性があります。
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white"
        >
          トップへ戻る
        </Link>
      </div>
    </main>
  );
}
