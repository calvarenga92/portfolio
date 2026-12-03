import Link from "next/link";
import Image from "next/image";
import { logo, nav, site } from "@/content/site";
import { Logo } from "./Logo";
import { Container } from "./primitives";

// Itens de ancora (#secao) sao sempre resolvidos a partir da home, para
// funcionarem tambem de dentro de outra rota. Itens que ja sao uma rota
// (/ux) passam direto: prefixar geraria "//ux", que o navegador le como
// outro dominio.
const hrefFor = (href: string) => (href.startsWith("#") ? `/${href}` : href);

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-rule/70 bg-base/60 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl backdrop-saturate-150">
      <Container className="flex h-28 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label={`${site.shortName} — início`}
          className="flex items-center text-ink transition-colors hover:text-signal"
        >
          {logo.src ? (
            <Image
              src={logo.src}
              alt=""
              width={logo.width}
              height={logo.height}
              priority
              className="h-11 w-auto sm:h-14"
            />
          ) : (
            <Logo size={56} />
          )}
          <span className="ml-3 whitespace-nowrap text-lg font-semibold tracking-[-0.025em] text-ink sm:ml-3.5 sm:text-xl">
            {site.name}
          </span>
        </Link>

        <nav aria-label="Seções do site" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={hrefFor(item.href)}
              className="text-base text-ink-soft transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <p className="hidden items-center gap-2.5 text-base text-ink-soft sm:flex">
          <span
            aria-hidden="true"
            className="beacon inline-block size-2 shrink-0 rounded-full bg-live"
          />
          <span className="hidden xl:inline">Disponível para projetos</span>
          <span className="hidden sm:inline xl:hidden">Disponível</span>
        </p>
      </Container>

      <nav
        aria-label="Seções do site"
        className="border-t border-rule lg:hidden"
      >
        <ul className="flex gap-6 overflow-x-auto px-6 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {nav.map((item) => (
            <li key={item.href} className="shrink-0">
              <Link href={hrefFor(item.href)} className="text-base text-ink-soft">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
