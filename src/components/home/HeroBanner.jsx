import { Link } from "react-router-dom";
import { HERO_IMAGE } from "@/lib/constants";

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden mx-30 mt-10">
      <div className="relative h-[280px] sm:h-[360px] lg:h-[480px]">
        <img
          src={HERO_IMAGE}
          alt="New arrivals in computing"
          className="size-full object-cover"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-4 text-center text-white">
          <h1 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            New Arrivals in Computing
          </h1>
          <Link
            to="/category/computing"
            className="inline-flex h-10 items-center justify-center rounded-full bg-brand px-8 text-sm font-medium text-white transition-colors hover:bg-brand/90"
          >
            Shop now
          </Link>
        </div>
      </div>
    </section>
  );
}
