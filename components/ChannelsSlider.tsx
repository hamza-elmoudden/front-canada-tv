import Image from "next/image";
import { altText } from "@/lib/i18n";
import { getI18n } from "@/lib/locale";
import { MarqueeTrack } from "./MarqueeTrack";

// Logos in public/channel/. Filenames contain spaces and "+", so they are URL-encoded.
const CHANNELS: { file: string; name: string }[] = [
  { file: "Polsat.jpeg", name: "Polsat" },
  { file: "TVN.jpeg", name: "TVN" },
  { file: "Sky Sports.jpeg", name: "Sky Sports" },
  { file: "DAZN.jpeg", name: "DAZN" },
  { file: "bein.jpeg", name: "beIN Sports" },
  { file: "espn premiun.jpeg", name: "ESPN" },
  { file: "nextflex.jpeg", name: "Netflix" },
  { file: "hbo_max.jpeg", name: "HBO Max" },
  { file: "Disney+.jpeg", name: "Disney+" },
  { file: "primevideo.jpeg", name: "Prime Video" },
  { file: "paramount.jpeg", name: "Paramount+" },
  { file: "Ankiety TV.jpeg", name: "Ankiety TV" },
  { file: "tv.jpeg", name: "Live TV" },
];

export async function ChannelsSlider() {
  const { ui } = await getI18n();
  return (
    <div id="brands" aria-label={ui.channelsLabel} className="relative z-10 overflow-hidden border-y border-accent/15 bg-tint/10 py-10">
      {/* Edges fade via a mask (not a bg-coloured overlay) so they blend into whatever spectrum colour is behind. */}
      <div className="relative overflow-hidden mask-[linear-gradient(90deg,transparent,#000_80px,#000_calc(100%-80px),transparent)]">
        <MarqueeTrack animation="animate-scroll-ltr" className="flex w-max gap-12 hover:[animation-play-state:paused] motion-reduce:animate-none">
          {CHANNELS.map((c) => (
            <div className="group flex shrink-0 flex-col items-center gap-2 px-4 py-2 transition-transform duration-200 hover:scale-110" key={c.file}>
              <div className="relative size-16 overflow-hidden rounded-[14px] border border-fg/8 bg-fg/5">
                <Image
                  src={`/channel/${encodeURIComponent(c.file)}`}
                  alt={altText(ui.alt.channel, c.name)}
                  width={64}
                  height={64}
                  className="size-full object-cover"
                />
              </div>
              <span className="text-xs font-semibold tracking-[0.03em] text-muted transition-colors duration-300 group-hover:text-accent">{c.name}</span>
            </div>
          ))}
        </MarqueeTrack>
      </div>
    </div>
  );
}
