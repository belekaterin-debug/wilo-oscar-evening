import logoUrl from "@/assets/wilo-logo.png";

/**
 * Логотип Wilo, перекрашенный в белый CSS-фильтром.
 * Файл лежит в репозитории (не на CDN Lovable), чтобы работать и на GitHub Pages.
 */
export function WiloLogo({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <img
      src={logoUrl}
      alt="Wilo"
      width={354}
      height={152}
      {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      className={`w-auto brightness-0 invert ${className}`}
    />
  );
}
