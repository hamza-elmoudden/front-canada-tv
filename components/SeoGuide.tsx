import Link from "next/link";
import { formatAmount, pickPrice } from "@/lib/currency";
import { GUIDE, type GuideBlock, type GuideLink } from "@/lib/guide-copy";
import { getI18n } from "@/lib/locale";
import type { Plan } from "@/lib/sanity/types";
import { section } from "@/lib/ui";

const linkClass = "font-semibold text-accent underline underline-offset-2 transition-colors hover:text-fg";
const pClass = "mb-4 text-base leading-[1.8] text-muted";
const listClass = "mb-4 space-y-2 pl-6 text-base leading-[1.8] text-muted marker:text-accent";

/** Subscription length in months, read from the plan slug ("…-3-months") or title ("3 mois"). */
function planMonths(plan: Plan) {
  const m = /(\d+)[-\s]*(?:months?|mois)/i.exec(`${plan.slug ?? ""} ${plan.title?.en ?? ""} ${plan.title?.fr ?? ""}`);
  return m ? Number(m[1]) : null;
}

/** Long-form, server-rendered IPTV guide (copy in lib/guide-copy.ts). Plan prices come from the Sanity plans. */
export async function SeoGuide({ plans }: { plans: Plan[] }) {
  const { locale, tr, href } = await getI18n();
  const g = GUIDE[locale];

  const byLength = plans
    .map((plan) => ({ plan, months: planMonths(plan) }))
    .filter((p): p is { plan: Plan; months: number } => p.months != null)
    .sort((a, b) => a.months - b.months);

  const anchor = (l: GuideLink) => (
    <Link href={href(l.to)} className={linkClass}>
      {l.anchor}
    </Link>
  );

  const block = (b: GuideBlock, i: number) => {
    switch (b.kind) {
      case "p":
        return (
          <p key={i} className={pClass}>
            {b.text}
          </p>
        );
      case "ul":
      case "ol": {
        const List = b.kind;
        return (
          <List key={i} className={`${listClass} ${b.kind === "ul" ? "list-disc" : "list-decimal"}`}>
            {b.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </List>
        );
      }
      case "plans":
        return (
          <ul key={i} className={`${listClass} list-disc`}>
            {byLength.map(({ plan }) => {
              const price = pickPrice(plan.price, "CAD");
              return (
                <li key={plan._id}>
                  <Link href={href(`/plans/${plan.slug}`)} className={linkClass}>
                    {tr(plan.title)}
                  </Link>
                  {price ? `${locale === "fr" ? "\u00a0: " : ": "}${formatAmount(price.amount, price.currency, locale)}` : null}
                </li>
              );
            })}
          </ul>
        );
      case "links":
        return (
          <p key={i} className={pClass}>
            {b.links.map((l) => (
              <span key={l.to}>
                {l.lead} {anchor(l)}
                {l.tail}{" "}
              </span>
            ))}
          </p>
        );
    }
  };

  return (
    <section id="guide" aria-labelledby="guide-title" className={`${section} scroll-mt-20`}>
      <article className="mx-auto max-w-[820px]">
        <h2 id="guide-title" className="mb-6 text-[clamp(1.6rem,3.5vw,2.5rem)] leading-[1.3] font-extrabold text-fg">
          {g.title}
        </h2>
        <p className={pClass}>{g.intro}</p>
        {g.sections.map((s) => (
          <section key={s.title} className="mt-10">
            <h3 className="mb-3 text-[1.3rem] leading-[1.4] font-bold text-fg">{s.title}</h3>
            {s.blocks.map(block)}
          </section>
        ))}
        <footer className="mt-12 rounded-[20px] border border-accent/20 bg-tint/10 p-7">
          <p className="mb-4 text-base leading-[1.8] text-fg">{g.closing.text}</p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">{g.closing.links.map((l) => <span key={l.to}>{anchor(l)}</span>)}</p>
        </footer>
      </article>
    </section>
  );
}
