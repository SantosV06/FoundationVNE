import { localizedHead } from "@/lib/i18n/seo";
import { T } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Coffee, ArrowUpRight, Phone } from "lucide-react";
import { PageIntro, Shell } from "@/components/shell";
import { org } from "@/data/site";

export const Route = createFileRoute("/cafe")({
  head: ({ matches }) =>
    localizedHead(
      {
        meta: [
          { title: "Café V.N.E. | Fundación VNE" },
          {
            name: "description",
            content:
              "Hallacas, bollos, cachapas, tequeños, pastelitos y empanadas. Cada compra apoya el Proyecto Génesis.",
          },
        ],
      },
      matches.at(-1)?.search ?? {},
    ),
  component: CafePage,
});

const products = [
  "Hallacas",
  "Bollos",
  "Cachapas",
  "Tequeños",
  "Pastelitos",
  "Empanadas",
] as const;

function CafePage() {
  return (
    <Shell>
      <PageIntro
        kicker="Café V.N.E."
        title="Compra con propósito"
        lede="Hallacas, bollos, cachapas, tequeños, pastelitos y empanadas. Cada compra apoya el Proyecto Génesis."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <img
            src="/cafe/productos.jpg"
            alt="Productos de Café V.N.E.: hallacas, bollos, cachapas, tequeños, pastelitos y empanadas."
            className="w-full rounded-card border border-line object-cover dark:border-white/10"
            width={1080}
            height={1350}
          />
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-gold/10 px-3 py-1 text-xs font-bold tracking-wider text-gold-deep uppercase">
              <Coffee className="size-4" />
              <T>Lo que vendemos</T>
            </div>
            <h2 className="mt-4 font-display text-3xl text-navy dark:text-cream sm:text-4xl">
              <T>Productos venezolanos</T>
            </h2>
            <p className="editorial-justify mt-4 text-lg leading-relaxed text-mist dark:text-cream/80">
              <T>Compra nuestros productos y apoya el Proyecto Génesis.</T>
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {products.map((name) => (
                <li
                  key={name}
                  className="rounded-card border border-line bg-card px-4 py-3 text-center text-sm font-semibold text-navy dark:border-white/10 dark:bg-navy dark:text-cream"
                >
                  <T>{name}</T>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm font-medium tracking-wide text-mist dark:text-cream/70">
              <T>Hallacas · Bollos · Cachapas · Tequeños · Pastelitos · Empanadas</T>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-navy text-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-20">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">
              <T>Por cada producto</T>
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">
              <T>$1 por cada producto</T>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-cream/85">
              <T>Por cada producto que compres, destinamos $1 al Proyecto de Ley Riqueza VNE.</T>
            </p>
            <p className="mt-4 leading-relaxed text-cream/75">
              <T>Una iniciativa de la Fundación Venezuela Nueva Esperanza LLC</T>
            </p>
            <p className="mt-6 inline-block rounded-full bg-gold px-5 py-2 font-display text-xl font-semibold text-navy">
              <T>Meta: $5 millones</T>
            </p>
            <p className="mt-4 text-cream/80">
              <T>Una comunidad para inmigrantes con propósito.</T>
            </p>
            <p className="mt-2 font-display text-xl italic text-gold">
              <T>Por un mejor futuro</T>
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/genesis"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold px-6 text-sm font-bold text-navy"
              >
                <T>Ver Proyecto Génesis</T>
                <ArrowUpRight className="size-4" />
              </Link>
              <Link
                to="/donaciones"
                className="inline-flex h-12 items-center justify-center rounded-full border border-cream/40 px-6 text-sm font-bold"
              >
                <T>Apoyar los proyectos</T>
              </Link>
            </div>
          </div>
          <img
            src="/cafe/info.jpg"
            alt="Afiche informativo de Café V.N.E.: un dólar por cada producto."
            className="w-full rounded-card border border-white/10 object-cover"
            width={1080}
            height={1350}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-xl rounded-card border border-line bg-card p-8 dark:border-white/10 dark:bg-navy">
          <h3 className="font-display text-2xl text-navy dark:text-cream">
            <T>Cómo pedir</T>
          </h3>
          <p className="mt-3 leading-relaxed text-mist dark:text-cream/75">
            <T>Consultas y pedidos por los teléfonos de la fundación.</T>
          </p>
          <div className="mt-6 space-y-3 text-sm">
            <a
              href={`tel:${org.adminTel}`}
              className="flex items-center gap-2 font-medium text-navy hover:text-gold-deep dark:text-cream dark:hover:text-gold"
            >
              <Phone className="size-4 text-gold" />
              {org.adminPhone}
            </a>
            <a
              href={`tel:${org.executiveTel}`}
              className="flex items-center gap-2 font-medium text-navy hover:text-gold-deep dark:text-cream dark:hover:text-gold"
            >
              <Phone className="size-4 text-gold" />
              {org.executivePhone}
            </a>
          </div>
        </div>
      </section>
    </Shell>
  );
}
