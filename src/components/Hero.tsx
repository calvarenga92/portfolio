import Image from "next/image";
import {
  headline,
  heroBadge,
  heroGreeting,
  heroMarquee,
  heroStage,
  heroStats,
  intro,
  services,
} from "@/content/profile";
import { portrait, site } from "@/content/site";
import { uxCta } from "@/content/ux";
import { BrandIcon } from "./BrandIcon";
import { Button } from "./Button";
import { Container } from "./primitives";
import { Icon } from "./icons";

const lineTone: Record<string, string> = {
  method: "text-probe",
  plain: "text-ink",
  ok: "text-live",
};

export function Hero() {
  return (
    <div className="relative overflow-hidden pt-44 pb-16 sm:pt-48 sm:pb-24">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-10">
          <div>
            <p className="rise inline-flex items-center gap-2.5 rounded-full border border-rule-strong bg-surface/60 px-3.5 py-1.5 text-sm text-ink-soft backdrop-blur-sm">
              <span aria-hidden="true" className="beacon size-2 rounded-full bg-live" />
              {heroBadge}
            </p>

            <p className="rise mt-8 text-lg text-ink-soft" style={{ animationDelay: "60ms" }}>
              {heroGreeting}
            </p>
            <h1 className="mt-1 text-[clamp(3rem,7.4vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.045em]">
              {site.name.split(" ").map((word, i) => (
                <span
                  key={word}
                  className="rise text-shine block pb-[0.06em]"
                  style={{ animationDelay: `${120 + i * 110}ms` }}
                >
                  {word}
                </span>
              ))}
            </h1>
            <p
              className="rise mt-6 text-balance text-[clamp(1.35rem,2.4vw,1.9rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-ink"
              style={{ animationDelay: "340ms" }}
            >
              {site.role}.{" "}
              <span className="text-ink-soft">{headline.join(" ")}</span>
            </p>

            <p
              className="rise mt-7 max-w-[54ch] text-lg leading-[1.65] text-ink-soft"
              style={{ animationDelay: "420ms" }}
            >
              {intro}
            </p>

            <div className="rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: "500ms" }}>
              <Button href={uxCta.secondary.href} variant="solid">
                {uxCta.secondary.label}
              </Button>
              <Button href={uxCta.primary.href} variant="outline">
                {uxCta.primary.label}
              </Button>
            </div>

            <dl
              className="rise mt-12 grid max-w-xl grid-cols-3 divide-x divide-rule-strong"
              style={{ animationDelay: "580ms" }}
            >
              {heroStats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end px-4 first:pl-0">
                  <dt className="mt-1 text-xs leading-snug text-ink-faint">{s.label}</dt>
                  <dd className="tnum text-3xl font-medium text-signal">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <HeroStage />
        </div>
      </Container>

      <div
        className="rise marquee mt-20 border-y border-rule/70 bg-surface/30 py-5 backdrop-blur-sm"
        style={{ animationDelay: "700ms" }}
      >
        <ul aria-label="Tecnologias que uso" className="marquee-track flex w-max gap-12">
          {[...heroMarquee, ...heroMarquee].map((label, i) => (
            <li
              key={`${label}-${i}`}
              aria-hidden={i >= heroMarquee.length}
              className="flex shrink-0 items-center gap-2.5 text-base text-ink-soft"
            >
              <BrandIcon label={label} size={20} />
              {label}
            </li>
          ))}
        </ul>
      </div>

      <Container>
        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              data-tilt
              className="card-fx rounded-2xl border border-rule bg-surface/70 p-7 backdrop-blur-sm sm:p-8"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl border border-signal/30 bg-signal/10">
                  <Icon name={service.icon} size={22} className="text-signal" />
                </span>
                <h2 className="text-balance text-lg font-semibold leading-snug tracking-[-0.015em] text-ink">
                  {service.title}
                </h2>
              </div>
              <p className="mt-4 text-base leading-[1.6] text-ink-soft">{service.body}</p>
            </article>
          ))}
        </div>
      </Container>
    </div>
  );
}

// Cena da direita: a tela real do Rango em perspectiva, a chamada real da API
// por cima e o retrato. Camadas em profundidades diferentes, cada uma flutuando
// no seu tempo.
function HeroStage() {
  const { screen, request, chip } = heroStage;
  return (
    <div
      className="rise stage relative mx-auto aspect-[1/0.92] w-full max-w-[36rem]"
      style={{ animationDelay: "250ms" }}
      data-parallax="0.04"
    >
      <div aria-hidden="true" className="stage-glow" />

      <figure className="stage-screen absolute right-[-6%] top-[4%] w-[78%] overflow-hidden rounded-xl border border-rule-strong bg-surface">
        <div className="flex items-center gap-1.5 border-b border-rule-strong bg-surface-high px-3 py-2">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 truncate rounded bg-base/70 px-2 py-0.5 font-mono text-[0.68rem] text-ink-faint">
            {screen.url}
          </span>
        </div>
        <Image
          src={screen.src}
          alt={screen.alt}
          width={screen.width}
          height={screen.height}
          priority
          className="h-auto w-full"
          sizes="(min-width: 1024px) 28rem, 78vw"
        />
      </figure>

      {portrait.enabled && (
        <div className="stage-portrait absolute left-[8%] top-[14%] z-10 w-[58%]">
          <div className="portrait-fx">
            <Image
              src={portrait.src}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              priority
              unoptimized
              className="aspect-square w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      )}

      <div className="stage-code absolute bottom-[0%] right-[-2%] z-20 w-[60%] rounded-xl border border-rule-strong bg-base/85 p-4 shadow-2xl backdrop-blur-md">
        <p className="flex items-center gap-2 font-mono text-[0.7rem] text-ink-faint">
          <BrandIcon label="Java" size={13} />
          {request.title}
        </p>
        <pre className="mt-2.5 space-y-1 whitespace-pre-wrap font-mono text-[0.7rem] leading-relaxed sm:text-[0.76rem]">
          {request.lines.map((l) => (
            <code key={l.text} className={`block ${lineTone[l.kind]}`}>
              {l.kind === "ok" ? "← " : ""}
              {l.text}
            </code>
          ))}
        </pre>
      </div>

      <p className="stage-chip absolute z-20 hidden sm:block left-[-2%] top-[6%] rounded-full border border-live/40 bg-base/85 px-3 py-1.5 font-mono text-[0.68rem] text-live shadow-xl backdrop-blur-md">
        {chip}
      </p>
    </div>
  );
}
