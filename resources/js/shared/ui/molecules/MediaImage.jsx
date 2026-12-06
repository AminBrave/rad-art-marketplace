import { useState } from "react";
import { AlertTriangle, ImageOff } from "lucide-react";
import { useLanguage } from "../../i18n";
import { cn } from "../../../lib/utils";
import { Skeleton } from "../atoms/Skeleton";

/**
 * MOLECULE — MediaImage: an image with a shimmer while loading and an explicit,
 * accessible "unavailable" state. Fills its positioned parent; size it with className.
 * `variant` asks the server for a named rendition (?variant=card|detail).
 */
export function MediaImage({ src, alt = "", className, imageClassName, loading = "lazy", decoding = "async", fetchPriority, width, height, variant }) {
    const { t } = useLanguage();
    const imageSrc = src && variant ? `${src}${src.includes("?") ? "&" : "?"}variant=${encodeURIComponent(variant)}` : src;
    const [loadedSrc, setLoadedSrc] = useState(null);
    const [failedSrc, setFailedSrc] = useState(null);
    const loaded = Boolean(imageSrc) && loadedSrc === imageSrc;
    const failed = Boolean(imageSrc) && failedSrc === imageSrc;
    const unavailable = !imageSrc || failed;

    return (
        <span className={cn("relative isolate block overflow-hidden bg-surface-muted", unavailable && "min-h-32", className)} aria-busy={!loaded && !unavailable}>
            {unavailable ? (
                <span
                    role={alt ? "img" : "status"}
                    aria-label={alt ? `${alt}: ${t("تصویر در دسترس نیست")}` : undefined}
                    className="absolute inset-0 grid min-h-32 place-items-center overflow-hidden bg-linear-to-br from-paper to-surface-muted text-center"
                >
                    <span className="relative z-10 flex flex-col items-center gap-2 px-4 pb-10 text-sm font-semibold text-muted">
                        <span className="grid size-14 place-items-center border border-terracotta/30 bg-paper/80 text-terracotta"><ImageOff size={27} strokeWidth={1.5} aria-hidden="true" /></span>
                        <span>{t("تصویر در دسترس نیست")}</span>
                    </span>
                    <span role="note" className="absolute inset-x-0 bottom-0 z-20 flex items-start gap-2 border-t border-danger bg-danger px-3 py-2 text-start text-xs font-medium leading-5 text-inverse">
                        <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                        <span className="min-w-0">
                            <span className="block font-bold">{t("خطا در نمایش تصویر")}</span>
                            <span className="block opacity-95">{imageSrc ? t("فایل پیدا نشد یا دریافت آن ناموفق بود.") : t("نشانی تصویر ثبت نشده است.")}</span>
                        </span>
                    </span>
                </span>
            ) : (
                <>
                    {!loaded && <Skeleton className="absolute inset-0 h-full w-full" />}
                    <img
                        src={imageSrc}
                        alt={alt}
                        loading={loading}
                        decoding={decoding}
                        fetchpriority={fetchPriority}
                        width={width}
                        height={height}
                        onLoad={() => setLoadedSrc(imageSrc)}
                        onError={() => setFailedSrc(imageSrc)}
                        className={cn("absolute inset-0 block size-full transition-opacity duration-200 motion-reduce:transition-none", loaded ? "opacity-100" : "opacity-0", imageClassName)}
                    />
                </>
            )}
        </span>
    );
}
