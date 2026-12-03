import Image from "next/image";
import { headline, intro, services } from "@/content/profile";
import { portrait } from "@/content/site";
import { uxCta } from "@/content/ux";
import { Button } from "./Button";
import { Container } from "./primitives";
import { Icon } from "./icons";

export function Hero() {
  return (
    <div className="pt-44 pb-20 sm:pt-48 sm:pb-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16">
          <div>
            <h1 className="text-[clamp(2.5rem,7vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
              {headline.map((line, i) => (
                <span
                  key={line}
                  className={`rise block ${i === headline.length - 1 ? "text-shine" : ""}`}
                  style={{ animationDelay: `${i * 110}ms` }}
                >
                  {i < headline.length - 1 ? `${line} ` : line}
                </span>
              ))}
            </h1>

            <p
              className="rise mt-8 max-w-[58ch] text-lg leading-[1.65] text-ink-soft"
              style={{ animationDelay: "380ms" }}
            >
              {intro}
            </p>

            <div
              className="rise mt-10 flex flex-wrap gap-3"
              style={{ animationDelay: "440ms" }}
            >
              <Button href={uxCta.primary.href} variant="solid">
                {uxCta.primary.label}
              </Button>
              <Button href={uxCta.secondary.href} variant="outline">
                {uxCta.secondary.label}
              </Button>
            </div>
          </div>

          {portrait.enabled && (
            <div
              className="rise order-first w-36 shrink-0 sm:w-44 lg:order-none lg:w-[17rem]"
              data-parallax="0.08"
              style={{ animationDelay: "160ms" }}
            >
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
        </div>

        <div
          className="rise mt-16 grid gap-5 lg:grid-cols-3"
          style={{ animationDelay: "500ms" }}
        >
          {services.map((service) => (
            <article key={service.title} data-tilt className="card-fx rounded-2xl border border-rule bg-surface/70 p-7 backdrop-blur-sm sm:p-8">
              <div className="flex items-center gap-3">
                <Icon name={service.icon} size={26} className="text-signal" />
                <h2 className="text-balance text-lg font-semibold leading-snug tracking-[-0.015em] text-signal">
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
