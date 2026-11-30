import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y } from "swiper/modules";
import {
  ArrowLeft,
  ArrowRight,
  BusFront,
  Clock,
  Wallet,
  MapPinned,
  Bookmark,
  Footprints,
  MessageCircle,
} from "lucide-react";

import "swiper/css";

// Edit / translate freely. `tone` picks the card color, `tag` is the small label.
const DEFAULT_TIPS = [
  {
    icon: Clock,
    tone: "amber",
    tag: "Timing",
    title: "Leave before the rush",
    text: "Mornings and evenings are the busiest. Leave 20–30 minutes earlier and you will usually find a seat.",
  },
  {
    icon: MapPinned,
    tone: "teal",
    tag: "Route",
    title: "Check the stop list first",
    text: "Stop names are often spelled differently. Open the route page and confirm your stop is really on it.",
  },
  {
    icon: Wallet,
    tone: "sky",
    tag: "Fare",
    title: "Keep small change ready",
    text: "Fares depend on distance. Small notes make paying quick and avoid arguments over change.",
  },
  {
    icon: MessageCircle,
    tone: "rose",
    tag: "Onboard",
    title: "Tell the helper your stop",
    text: "Say your stop name when you board. The helper can call it out before you arrive.",
  },
  {
    icon: Bookmark,
    tone: "amber",
    tag: "Shortcut",
    title: "Save the routes you use",
    text: "Tap Save on a bus you ride often, so your daily routes are one tap away.",
  },
  {
    icon: Footprints,
    tone: "teal",
    tag: "Boarding",
    title: "Board where it stops",
    text: "Wait at the marked stop and step back from the road. Buses rarely stop for you in between.",
  },
];

// Full class strings so Tailwind can see them
const TONES = {
  amber: {
    card: "bg-amber-300 text-amber-950",
    mark: "text-amber-950/10",
    tag: "bg-amber-950/10 text-amber-950",
    icon: "bg-amber-950 text-amber-300",
    text: "text-amber-950/80",
  },
  teal: {
    card: "bg-teal-800 text-white",
    mark: "text-white/10",
    tag: "bg-white/15 text-white",
    icon: "bg-white text-teal-800",
    text: "text-teal-50/90",
  },
  sky: {
    card: "bg-sky-200 text-sky-950",
    mark: "text-sky-950/10",
    tag: "bg-sky-950/10 text-sky-950",
    icon: "bg-sky-950 text-sky-200",
    text: "text-sky-950/80",
  },
  rose: {
    card: "bg-rose-200 text-rose-950",
    mark: "text-rose-950/10",
    tag: "bg-rose-950/10 text-rose-950",
    icon: "bg-rose-950 text-rose-200",
    text: "text-rose-950/80",
  },
};

/**
 * Split layout: heading + controls on the left, bold color-block cards on the right.
 * Cards have a fixed width so the next one peeks past the edge (clearly swipeable).
 * A thin progress bar and counter replace pagination dots. No autoplay.
 */
const CommuterTips = ({
  title = "Ride smarter in Dhaka",
  description = "Short tips from everyday commuters. Drag or swipe to read them all.",
  tips = DEFAULT_TIPS,
}) => {
  const swiperRef = useRef(null);
  const [ui, setUi] = useState({ progress: 0, start: true, end: false });

  const total = tips.length;
  const current = Math.round(ui.progress * (total - 1)) + 1;
  const fill = 100 / total + ui.progress * (100 - 100 / total);
  const pad = (n) => String(n).padStart(2, "0");

  const sync = (s) =>
    setUi({ progress: Math.min(1, Math.max(0, s.progress || 0)), start: s.isBeginning, end: s.isEnd });

  const navBtn =
    "flex h-12 w-12 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-35";

  return (
    <section className="relative my-14" aria-label={title}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-10">
        {/* Left: heading + controls */}
        <div className="flex flex-col">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-800">
            <BusFront className="h-3.5 w-3.5" aria-hidden="true" />
            Commuter tips
          </span>
          <h2 className="mt-4 text-3xl font-black leading-[1.05] tracking-tight text-slate-900 sm:text-4xl">
            {title}
          </h2>
          {description && (
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{description}</p>
          )}

          <div className="mt-6 lg:mt-auto lg:pt-10">
            <div className="mb-3 flex items-baseline gap-1.5 tabular-nums" aria-live="polite">
              <span className="text-3xl font-black text-slate-900">{pad(current)}</span>
              <span className="text-sm font-semibold text-slate-400">/ {pad(total)}</span>
            </div>

            <div className="mb-5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
              <div
                className="h-full rounded-full bg-teal-700 transition-[width] duration-300 motion-reduce:transition-none"
                style={{ width: `${fill}%` }}
              />
            </div>

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                disabled={ui.start}
                aria-label="Previous tip"
                className={`${navBtn} border border-slate-300 bg-white text-slate-800 hover:border-teal-700 hover:text-teal-700`}
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                disabled={ui.end}
                aria-label="Next tip"
                className={`${navBtn} bg-teal-700 text-white hover:bg-teal-800`}
              >
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: slider */}
        <Swiper
          modules={[A11y]}
          className="w-full"
          grabCursor
          spaceBetween={16}
          slidesPerView="auto"
          onSwiper={(s) => {
            swiperRef.current = s;
            sync(s);
          }}
          onProgress={sync}
          onSlideChange={sync}
          onResize={sync}
        >
          {tips.map(({ icon: Icon, tone = "teal", tag, title: tipTitle, text }, i) => {
            const c = TONES[tone] || TONES.teal;
            return (
              <SwiperSlide key={tipTitle} className="!h-auto !w-[260px] sm:!w-[300px]">
                <article
                  className={`group relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-[32px] p-6 ${c.card}`}
                >
                  <Icon
                    className={`pointer-events-none absolute -bottom-8 -right-8 h-44 w-44 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110 motion-reduce:transform-none ${c.mark}`}
                    aria-hidden="true"
                  />

                  <div className="relative flex items-center justify-between">
                    {tag ? (
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${c.tag}`}>{tag}</span>
                    ) : (
                      <span />
                    )}
                    <span className="text-sm font-bold tabular-nums opacity-70" aria-hidden="true">
                      {pad(i + 1)}
                    </span>
                  </div>

                  <div className="relative">
                    <span className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${c.icon}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-2xl font-black leading-tight tracking-tight">{tipTitle}</h3>
                    <p className={`mt-2 text-sm leading-relaxed ${c.text}`}>{text}</p>
                  </div>
                </article>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
};

export default CommuterTips;