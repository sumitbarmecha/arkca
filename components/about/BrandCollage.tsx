import Image from "next/image";
import { MapPin, Clock } from "lucide-react";
import { aboutImages } from "@/lib/about-facts";
import { asset } from "@/lib/assetPath";
import { cn } from "@/lib/utils";

/**
 * Brand photo collage: a tall office photo, an overlapping recycling photo and two floating
 * fact cards. Pure CSS, so it also works as a server component.
 */
export function BrandCollage({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <div className={cn("relative mx-auto w-full max-w-[34rem] pb-10 pr-6 sm:pr-10", className)}>
      {/* soft backdrop */}
      <div
        aria-hidden
        className="absolute -left-4 top-6 size-[85%] rounded-[2.5rem] bg-mint-1 sm:-left-8"
      />
      <div
        aria-hidden
        className="absolute -right-2 top-0 size-24 rounded-full border border-line-2 sm:size-32"
      />

      <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-40px_color-mix(in_srgb,var(--color-primary)_65%,transparent)]">
        <Image
          src={asset(aboutImages.office.src)}
          alt={aboutImages.office.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 480px, 90vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-brand/40 via-transparent to-transparent"
        />
      </div>

      {/* overlapping second photo */}
      <div className="group absolute -bottom-0 right-0 aspect-[4/5] w-[38%] overflow-hidden rounded-[1.5rem] border-[6px] border-white shadow-[0_24px_50px_-28px_color-mix(in_srgb,var(--color-primary)_70%,transparent)] sm:w-[34%]">
        <Image
          src={asset(aboutImages.recycling.src)}
          alt={aboutImages.recycling.alt}
          fill
          sizes="180px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </div>

      {/* floating cards */}
      <div className="float-slow absolute left-3 top-8 flex items-center gap-3 rounded-2xl border border-white/70 bg-white/90 py-2.5 pl-2.5 pr-4 shadow-[0_18px_40px_-20px_color-mix(in_srgb,var(--color-primary)_55%,transparent)] backdrop-blur sm:-left-6">
        <span className="grid size-10 place-items-center rounded-xl bg-brand text-white">
          <MapPin className="size-[18px]" aria-hidden />
        </span>
        <span>
          <span className="font-display block text-base font-bold leading-5 text-brand">4 offices</span>
          <span className="block text-[11px] leading-4 text-ink-4">Delhi · Mumbai · Kolkata · Guwahati</span>
        </span>
      </div>

      <div className="float-slow absolute bottom-16 left-2 flex items-center gap-3 rounded-2xl border border-white/70 bg-white/90 py-2.5 pl-2.5 pr-4 shadow-[0_18px_40px_-20px_color-mix(in_srgb,var(--color-primary)_55%,transparent)] backdrop-blur [animation-delay:-3s] sm:-left-8">
        <span className="grid size-10 place-items-center rounded-xl bg-accent text-brand">
          <Clock className="size-[18px]" aria-hidden />
        </span>
        <span>
          <span className="font-display block text-base font-bold leading-5 text-brand">24-hour reply</span>
          <span className="block text-[11px] leading-4 text-ink-4">On every enquiry</span>
        </span>
      </div>
    </div>
  );
}
