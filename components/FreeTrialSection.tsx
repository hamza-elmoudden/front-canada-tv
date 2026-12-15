import Link from "next/link";
import { getI18n } from "@/lib/locale";
import { btnPrimary, section, sectionHeadCenter, sectionLabel, sectionSubCenter, sectionTitle } from "@/lib/ui";

/** Home-page block for the 24-hour free test; the button opens the contact form with the subject filled in. */
export async function FreeTrialSection() {
  const { ui, href } = await getI18n();
  const t = ui.freeTrial;

  return (
    <section id="free-trial" aria-labelledby="free-trial-title" className={`${section} scroll-mt-20`}>
      <div className="mx-auto max-w-[1000px] rounded-[20px] border border-warm/40 bg-surface px-8 py-12 max-[480px]:px-5">
        <div className={sectionHeadCenter}>
          <span className={sectionLabel}>{t.label}</span>
          <h2 id="free-trial-title" className={sectionTitle}>{t.title}</h2>
          <p className={sectionSubCenter}>{t.sub}</p>
        </div>

        <ol className="grid grid-cols-3 gap-4 max-md:grid-cols-1">
          {t.steps.map(([title, text], i) => (
            <li key={title} className="rounded-2xl border border-line bg-fg/4 p-6 text-center">
              <span aria-hidden className="mx-auto mb-3 flex size-10 items-center justify-center rounded-full bg-cta font-extrabold text-ink">
                {i + 1}
              </span>
              <h3 className="mb-2 font-bold text-fg">{title}</h3>
              <p className="text-[0.9rem] leading-[1.7] text-muted">{text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 text-center">
          <Link href={href("/contact?trial=24h")} className={btnPrimary}>
            {t.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
