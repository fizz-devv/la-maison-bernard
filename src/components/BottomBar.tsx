import { Phone, MapPin, Mail } from "lucide-react";
import { BAKERY } from "@/data/bakery";

export function BottomBar() {
  return (
    <div
      role="region"
      aria-label="Actions rapides"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-espresso/15 bg-espresso/98 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] text-porcelain shadow-[0_-4px_20px_rgba(31,24,21,0.12)] backdrop-blur-sm"
    >
      <div className="mx-auto grid max-w-2xl grid-cols-3 gap-2">
        <a
          href={BAKERY.phoneHref}
          className="flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl bg-porcelain/10 px-2 py-2 text-center text-xs font-medium text-porcelain transition-colors hover:bg-porcelain/20 sm:flex-row sm:gap-2 sm:text-sm"
        >
          <Phone className="h-4 w-4 shrink-0 text-[#E5B896]" aria-hidden="true" />
          <span className="leading-tight">Appeler</span>
        </a>

        <a
          href={BAKERY.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl bg-copper px-2 py-2 text-center text-xs font-semibold text-chalk transition-colors hover:bg-copper-dark sm:flex-row sm:gap-2 sm:text-sm"
        >
          <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="leading-tight">Y aller</span>
        </a>

        <a
          href={BAKERY.emailHref}
          className="flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl bg-porcelain/10 px-2 py-2 text-center text-xs font-medium text-porcelain transition-colors hover:bg-porcelain/20 sm:flex-row sm:gap-2 sm:text-sm"
        >
          <Mail className="h-4 w-4 shrink-0 text-[#E5B896]" aria-hidden="true" />
          <span className="leading-tight">Traiteur / Contact</span>
        </a>
      </div>
    </div>
  );
}
