import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { cn } from "@/lib/utils";
import { BazaarButton } from "./bazaar-button";
import { MyketButton } from "./myket-button";

interface Props {
  locale: Locale;
  d: Dictionary;
  placement: "hero" | "final";
  className?: string;
}

/** هر دو فروشگاه کنار هم؛ روی موبایل زیر هم نمی‌افتند مگر جا نباشد */
export function DownloadButtons({ locale, d, placement, className }: Props) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <MyketButton locale={locale} placement={placement} label={d.common.downloadLabel} alt={d.common.downloadAlt} />
      <BazaarButton locale={locale} placement={placement} label={d.common.bazaarLabel} alt={d.common.bazaarAlt} />
    </div>
  );
}