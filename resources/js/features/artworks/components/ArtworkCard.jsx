import { Link } from 'react-router-dom';
import { formatArtworkPrice } from '../../../utils/formatArtworkPrice';
import { useLanguage } from '../../../shared/i18n';
import { localizedValue } from '../../../utils/localizedContent';
import { MediaImage } from '../../../shared/ui';
import { cn } from '../../../lib/utils';

export function ArtworkCard({ artwork, className = '', mediaLayout = 'grid', mediaDetails = {}, mediaDesign = 'classic' }) {
    const { locale, t } = useLanguage();
    if (!artwork) return null;
    const title = localizedValue(artwork, 'title', locale) || (locale === 'en' ? 'Artwork' : 'اثر هنری');
    const artistName = localizedValue(artwork.artist, 'display_name', locale) || artwork.artist?.name || '';
    const price = formatArtworkPrice(artwork.price, locale);
    const artworkTypeLabels = {
        painting_drawing: t('artworks.types.paintingDrawing'),
        sculpture_3d: t('artworks.types.sculpture3d'),
        photography: t('artworks.types.photography'),
        digital_art: t('artworks.types.digitalArt'),
        textile_fiber: t('artworks.types.textileFiber'),
        installation_mixed_media: t('artworks.types.installationMixedMedia'), calligraphy: t('artworks.types.calligraphy'), other: t('artworks.types.other'), calligraphy: t('artworks.types.calligraphy'), other: t('artworks.types.other'),
    };
    const show = (key) => mediaDetails[key] !== false;
    const showCategory = show('artworkCategory') && Boolean(artwork.artwork_type);
    const showTitle = show('artworkTitle');
    const showArtist = show('artworkArtist') && Boolean(artistName);
    const showPrice = show('artworkPrice');
    const showEntryIcon = mediaDetails.artworkInfo !== false;
    const showInformation = showCategory || showTitle || showArtist || showPrice || showEntryIcon;

    return (
        <article data-card-design={mediaDesign}
            className={cn('group h-full min-w-0', showInformation && mediaLayout === 'list' && 'flex flex-row items-stretch gap-4 border-b border-border pb-4 sm:gap-6', showInformation && mediaLayout === 'list' && mediaDesign === 'editorial' && 'border-s-2 border-terracotta ps-3', showInformation && mediaLayout === 'list' && mediaDesign === 'minimal' && 'border-0 pb-2', mediaDesign === 'editorial' && mediaLayout !== 'list' && 'border border-border bg-paper p-2 sm:p-3', mediaDesign === 'minimal' && 'border-0', className)}>
            <Link to={`/artworks/${artwork.slug}`} className={cn("flex h-full min-w-0 flex-col outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus", showInformation && mediaLayout === "list" && "h-auto w-full flex-row items-center gap-4 sm:gap-6", showInformation && mediaLayout === "list" && mediaDesign === "editorial" && "gap-5", showInformation && mediaLayout === "list" && mediaDesign === "minimal" && "gap-3")}>
                <div className={cn("relative min-w-0 overflow-hidden bg-[linear-gradient(145deg,var(--color-surface-muted),var(--color-paper))]", mediaLayout === "list" && showInformation ? (mediaDesign === "editorial" ? "w-24 shrink-0 aspect-[4/5] sm:w-36" : mediaDesign === "minimal" ? "w-24 shrink-0 aspect-square sm:w-32" : "w-28 shrink-0 aspect-square sm:w-40") : "w-full")}>
                    <div className={cn("flex items-center justify-center bg-[linear-gradient(145deg,var(--color-surface-muted),var(--color-paper))]", mediaLayout === "list" && showInformation ? "h-full w-full" : mediaDesign === "minimal" ? "aspect-[4/5] w-full" : "aspect-artwork w-full")}>
                        <MediaImage src={artwork.image_url} alt={title} variant="card" className="h-full w-full" imageClassName="object-cover transition-opacity duration-300" />
                    </div>
                    <span aria-hidden="true" className="pointer-events-none absolute inset-0 border border-[color:color-mix(in_srgb,var(--color-ink)_5%,transparent)] transition-colors group-hover:border-[color:color-mix(in_srgb,var(--color-terracotta)_50%,transparent)]" />
                </div>
                {showInformation && <div className={cn("grid min-w-0 gap-1.5 transition-colors group-hover:border-terracotta/60", mediaLayout === "list" ? "flex-1 py-2" : mediaDesign === "editorial" ? "flex min-h-0 flex-1 flex-col px-2 pb-3 pt-4" : mediaDesign === "minimal" ? "flex min-h-0 flex-1 flex-col px-0.5 pb-3 pt-3" : "flex min-h-0 flex-1 flex-col border-b border-border px-0.5 pb-4 pt-4")}>
                    {(showCategory || showEntryIcon) && <div className="flex min-h-5 items-center justify-between gap-3">
                        {showCategory ? <span className="text-[11px] font-semibold text-terracotta-strong">{artworkTypeLabels[artwork.artwork_type] ?? t('artworks.artworkType')}</span> : <span />}
                        {showEntryIcon && <span className="text-[11px] text-subtle transition-transform group-hover:-translate-x-1" aria-hidden="true">←</span>}
                    </div>}
                    {showTitle && <h3 className="line-clamp-2 text-base font-extrabold leading-7 text-ink transition-colors group-hover:text-terracotta-strong">{title}</h3>}
                    {showArtist && <p className="text-sm text-muted">{artistName}</p>}
                    {showPrice && <p className="mt-auto pt-3 text-sm font-semibold text-ink">{price}</p>}
                </div>}
            </Link>
        </article>
    );
}
