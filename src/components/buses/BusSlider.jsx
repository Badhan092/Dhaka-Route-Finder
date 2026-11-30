import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Pagination } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";

import BusCard from "@/components/buses/BusCard";

/**
 * Swiper slider of bus tickets.
 * - 1.1 cards on mobile (next card peeks so it reads as swipeable), 2 on tablet, 3 on desktop
 * - Custom prev/next buttons that disable at the ends
 * - No autoplay (people are reading routes), keyboard + screen-reader support via A11y
 *
 * Panel color #E6F0EC must match the notch color in BusCard.jsx.
 */
const BusSlider = ({
  buses = [],
  title = "Popular routes",
  description = "Swipe through some of the most used bus services in Dhaka.",
}) => {
  const swiperRef = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  if (buses.length < 2) return null;

  const sync = (s) => setEdge({ start: s.isBeginning, end: s.isEnd });

  const navBtn =
    "flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-colors hover:border-teal-700 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-300 disabled:hover:text-slate-700";

  return (
    <section className="px-4 py-8 sm:px-6" aria-label={title}>
      <div className="rounded-[2rem] bg-[#E6F0EC] p-4 sm:p-6 lg:p-8">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              {title}
            </h2>
            {description && (
              <p className="mt-1 text-sm text-slate-600">{description}</p>
            )}
          </div>

          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              className={navBtn}
              onClick={() => swiperRef.current?.slidePrev()}
              disabled={edge.start}
              aria-label="Previous routes"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              className={navBtn}
              onClick={() => swiperRef.current?.slideNext()}
              disabled={edge.end}
              aria-label="Next routes"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <Swiper
          modules={[A11y, Pagination]}
          className="!pb-10"
          style={{
            "--swiper-pagination-color": "#0f766e",
            "--swiper-pagination-bullet-inactive-color": "#64748b",
            "--swiper-pagination-bullet-inactive-opacity": "0.35",
          }}
          spaceBetween={20}
          slidesPerView={1.1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1280: { slidesPerView: 3 },
          }}
          pagination={{ clickable: true, dynamicBullets: true }}
          onSwiper={(s) => {
            swiperRef.current = s;
            sync(s);
          }}
          onSlideChange={sync}
          onResize={sync}
        >
          {buses.map((bus) => (
            <SwiperSlide key={bus.slug} className="!h-auto">
              <BusCard bus={bus} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default BusSlider;