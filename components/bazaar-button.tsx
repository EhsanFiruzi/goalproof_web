import Image from "next/image";
import { SITE, withBase } from "@/lib/site";
import type { Locale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

interface Props {
  locale: Locale;
  label: string;
  alt?: string;
  placement: "hero" | "final";
  className?: string;
  imgClassName?: string;
}

/** دکمه‌ی رسمی دریافت از کافه‌بازار؛ فارسی: badge-new.png، انگلیسی: get-cafebazaar-en.png */
export function BazaarButton({ locale, label, alt, placement, className, imgClassName }: Props) {
  const src = withBase(locale === "fa" ? "/badge-new.png" : "/get-cafebazaar-en.png");
  return (
    <a
      href={SITE.bazaar}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      data-cta={placement}
      data-cta-destination="bazaar"
      className={cn(
        "inline-block rounded-xl transition duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt ?? label}
        width={200}
        height={60}
        unoptimized
        className={cn("h-14 w-auto", imgClassName)}
      />
    </a>
  );
}