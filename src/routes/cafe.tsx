import { localizedHead } from "@/lib/i18n/seo";
import { T, useLanguage } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Coffee, ArrowUpRight, Phone } from "lucide-react";
import { PageIntro, Shell } from "@/components/shell";
import { org } from "@/data/site";

export const Route = createFileRoute("/cafe")({
  head: ({ matches }) =>
    localizedHead(
      {
        meta: [
          { title: "Café V.N.E. | Punto de comida" },
          {
            name: "description",
            content:
              "Restaurante de Fundación VNE. Su actividad está destinada a financiar a la fundación.",
          },
          { name: "robots", content: "noindex" },
        ],
      },
      matches.at(-1)?.search ?? {},
    ),
  component: CafePage,
});

function CafePage() {
  const { t } = useLanguage();
  return (
    <Shell>
      <PageIntro
        kicker="Unidad productiva"
        title="Café V.N.E."
        lede="Punto de comida de Fundación VNE. Sus ingresos se destinan a financiar los programas de la fundación."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-gold/10 px-3 py-1 text-xs font-bold tracking-wider text-gold-deep uppercase">
              <Coffee className="size-4" />
              <T>El restaurante</T>
            </div>
            <h2 className="mt-4 font-display text-3xl text-navy dark:text-cream sm:text-4xl">
              <T>Unidad de comida de la fundación.</T>
            </h2>
            <p className="editorial-justify mt-4 text-lg leading-relaxed text-mist dark:text-cream/80">
              <T>
                Restaurante de Fundación VNE. Su actividad está destinada a financiar a la fundación.
              </T>
            </p>
            <p className="mt-4 leading-relaxed text-mist dark:text-cream/75">
              <T>Los ingresos se usan en los programas de la fundación.</T>
            </p>
          </div>
          <div className="rounded-card border border-line bg-card p-8 dark:border-white/10 dark:bg-navy">
            <h3 className="font-display text-2xl text-navy dark:text-cream">
              <T>Para qué sirve</T>
            </h3>
            <p className="mt-3 leading-relaxed text-mist dark:text-cream/75">
              <T>
                Es una unidad productiva cuyo propósito es generar recursos propios para sostener
                el trabajo de Fundación VNE.
              </T>
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <p className="font-semibold text-navy dark:text-cream">
                <T>Consultas</T>
              </p>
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
        </div>
      </section>

      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:py-20">
          <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">
            <T>Café V.N.E.</T>
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl sm:text-4xl">
            <T>Una unidad que contribuye al financiamiento de la fundación.</T>
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-cream/80">
            <T>
              Las unidades productivas de Fundación VNE, incluido este punto de comida, existen
              para generar ingresos que se destinan a los programas sociales.
            </T>
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/genesis"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold px-6 text-sm font-bold text-navy"
            >
              <T>Conocer Proyecto Génesis</T>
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
      </section>
    </Shell>
  );
}
