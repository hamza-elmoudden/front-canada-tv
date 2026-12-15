import { getI18n } from "@/lib/locale";
import { getReviews } from "@/lib/data";
import { resolveCountry } from "@/lib/testimonials";
import { MarqueeTrack } from "./MarqueeTrack";
import { section, sectionHeadCenter, sectionLabel, sectionSubCenter, sectionTitle } from "@/lib/ui";

function Stars({ rating, label }: { rating: number; label: string }) {
  return (
    <div role="img" aria-label={label} className="flex gap-0.5 text-warm">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} aria-hidden viewBox="0 0 24 24" width={16} height={16} fill={i < rating ? "currentColor" : "none"}>
          <use href="#star" />
        </svg>
      ))}
    </div>
  );
}

type CardItem = { id: string; name: string; rating: number; text: string; flag: string; country: string; plan: string };
type CardProps = { review: CardItem; starsLabel: string };

/** One star shape, referenced by every rating via <use>. Fill comes from the referencing <svg>. */
function StarSprite() {
  return (
    <svg aria-hidden width={0} height={0} className="absolute">
      <symbol id="star" viewBox="0 0 24 24">
        <path stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95L12 2.5z" />
      </symbol>
    </svg>
  );
}

function ReviewCard({ review, starsLabel }: CardProps) {
  const initials = review.name.split(/[\s-]+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <figure
      className="mr-6 flex w-[340px] shrink-0 flex-col rounded-[20px] border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40 max-[480px]:w-[280px]"
    >
      <div className="flex items-center justify-between gap-3">
        <Stars rating={review.rating} label={starsLabel} />
        {review.plan && (
          <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-0.5 text-[0.72rem] font-bold whitespace-nowrap text-accent">
            {review.plan}
          </span>
        )}
      </div>
      <blockquote className="mt-4 mb-6 flex-1 text-[0.95rem] leading-[1.7] text-fg">“{review.text}”</blockquote>
      <figcaption className="flex items-center gap-3">
        <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-full bg-cta text-sm font-extrabold text-ink">
          {initials}
        </span>
        <span className="min-w-0">
          <span className="block font-bold text-fg">{review.name}</span>
          <span className="flex items-center gap-1.5 text-[0.82rem] text-muted">
            {review.flag && <span aria-hidden className="text-base leading-none">{review.flag}</span>}
            {review.country}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/** Customer reviews from several countries, in two auto-scrolling rows (home page + plan pages). */
export async function TestimonialsSection({ id = "testimonials" }: { id?: string }) {
  const [{ locale, ui, tr }, reviews] = await Promise.all([getI18n(), getReviews()]);
  const items: CardItem[] = reviews
    .filter((r) => r.fullname && r.description)
    .map((r) => {
      const c = resolveCountry(r.country ?? "", locale);
      return {
        id: r._id,
        name: r.fullname!,
        rating: Math.min(5, Math.max(1, Math.round(r.stars ?? 5))),
        text: r.description!,
        flag: c.flag,
        country: c.name,
        plan: tr(r.plan),
      };
    });
  if (!items.length) return null;
  const l = ui.testimonials;
  const headingId = `${id}-title`;

  const countries = new Map(items.filter((r) => r.country).map((r) => [r.country.toLowerCase(), r]));
  const average = items.reduce((sum, r) => sum + r.rating, 0) / items.length;
  const averageText = average.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  // Two rows moving in opposite directions; MarqueeTrack adds the copy that makes the -50% translate loop seamlessly.
  const half = Math.ceil(items.length / 2);
  const rows = [
    { items: items.slice(0, half), anim: "animate-scroll-ltr" },
    { items: items.slice(half), anim: "animate-scroll-rtl" },
  ];

  return (
    <section id={id} aria-labelledby={headingId} className={`${section} relative isolate overflow-hidden px-0! max-[480px]:px-0!`}>
      <StarSprite />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-40 size-[560px] rounded-full opacity-[0.10] blur-3xl bg-[radial-gradient(circle_at_center,var(--color-sky),var(--color-lavender)_55%,transparent_70%)]" />
      </div>

      <div className={`${sectionHeadCenter} px-8 max-[480px]:px-[1.2rem]`}>
        <span className={sectionLabel}>{l.label}</span>
        <h2 id={headingId} className={sectionTitle}>{l.title}</h2>
        <p className={sectionSubCenter}>{l.sub}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <div className="flex items-center gap-3">
            <span className="text-[2rem] leading-none font-black text-fg">{averageText}</span>
            <span className="text-left">
              <Stars rating={Math.round(average)} label={l.stars.replace("{n}", averageText)} />
              <span className="text-xs text-muted">{l.rating}</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[2rem] leading-none font-black text-fg">{countries.size}</span>
            <span className="text-xs text-muted">{l.countries}</span>
          </div>
        </div>

        <ul className="mt-6 flex flex-wrap justify-center gap-2">
          {[...countries].map(([key, c]) => (
            <li key={key} className="flex items-center gap-1.5 rounded-full border border-line bg-fg/4 px-3 py-1 text-[0.82rem] font-semibold text-muted">
              {c.flag && <span aria-hidden className="text-base leading-none">{c.flag}</span>}
              {c.country}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-6">
        {rows.map((row, r) => (
          <div
            key={r}
            className="overflow-hidden mask-[linear-gradient(90deg,transparent,#000_80px,#000_calc(100%-80px),transparent)] motion-reduce:overflow-x-auto motion-reduce:mask-none"
          >
            <MarqueeTrack
              animation={`${row.anim} motion-reduce:animate-none`}
              className="flex w-max py-2 motion-reduce:pl-6 hover:[animation-play-state:paused]"
              style={{ animationDuration: `${row.items.length * 9}s` }}
            >
              {row.items.map((review) => (
                <ReviewCard key={review.id} review={review} starsLabel={l.stars.replace("{n}", String(review.rating))} />
              ))}
            </MarqueeTrack>
          </div>
        ))}
      </div>
    </section>
  );
}
