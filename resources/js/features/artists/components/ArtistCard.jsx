import { Link } from 'react-router-dom';
import { useLanguage } from '../../../shared/i18n';
import { localizedValue } from '../../../utils/localizedContent';
import { MediaImage } from '../../../shared/ui';
import { cn } from '../../../lib/utils';

export function ArtistCard({ artist, className = '', mediaLayout = 'grid', mediaDetails = {}, mediaDesign = 'classic' }) {
    const { locale } = useLanguage();
    if (!artist) return null;
    const name = localizedValue(artist, 'display_name', locale) || artist.name || (locale === 'en' ? 'Artist' : 'هنرمند');
    const initial = name.trim().slice(0, 1) || (locale === 'en' ? 'A' : 'ه');
    const show = (key) => mediaLayout === 'list' || mediaDetails[key] !== false;

    return (
        <article data-card-design={mediaDesign}
            className={cn('group relative h-full min-w-0 overflow-hidden bg-paper transition-colors duration-300', mediaDesign === 'classic' && 'border border-border hover:border-terracotta', mediaDesign === 'editorial' && 'border-s-2 border-terracotta bg-surface-muted/50', mediaDesign === 'minimal' && 'border-0', mediaLayout === 'list' && 'flex flex-row items-center gap-4 p-3 sm:gap-6', mediaLayout === 'list' && mediaDesign === 'editorial' && 'border-s-2 border-terracotta', mediaLayout === 'list' && mediaDesign === 'minimal' && 'p-2', className)}>
            <Link to={artist.slug ? `/artists/${artist.slug}` : '/artists'} aria-label={`${locale === 'en' ? 'View artist profile: ' : 'مشاهده پروفایل هنرمند: '}${name}`} className={cn("flex h-full min-w-0 flex-col bg-paper p-5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus sm:p-6", mediaLayout === "list" && "h-auto flex-1 flex-row items-center gap-4 p-0 sm:gap-6", mediaDesign === "editorial" && mediaLayout !== "list" && "p-6 sm:p-7", mediaDesign === "minimal" && "p-4 sm:p-5")}>
                <div className="flex items-start justify-between gap-4">
                    <div className={cn("h-16 w-16 shrink-0 overflow-hidden border border-sand bg-surface-muted text-2xl font-black text-terracotta-strong transition-colors duration-300 group-hover:border-ink", mediaLayout === "list" && "h-20 w-20 sm:h-24 sm:w-24", mediaDesign === "editorial" && "h-20 w-20 rounded-full border-2 border-paper shadow-sm", mediaDesign === "minimal" && "h-14 w-14 border-0")} aria-hidden="true">
                        {artist.avatar_url ? <MediaImage src={artist.avatar_url} alt="" className="h-full w-full" imageClassName="object-cover" /> : <div className="grid h-full w-full place-items-center">{initial}</div>}
                    </div>
                    {show('artistEyebrow') && <span className="pt-1 text-[11px] font-semibold tracking-wide text-subtle">{locale === 'en' ? 'RAD ART ARTIST' : 'هنرمند راد آرت'}</span>}
                </div>
                <div className={cn("mt-5 min-w-0 flex-1", mediaLayout === "list" && "mt-0", mediaDesign === "minimal" && mediaLayout !== "list" && "mt-4")}>
                    {show('artistName') && <h3 className="text-lg font-black leading-8 text-ink transition-colors group-hover:text-terracotta-strong">{name}</h3>}
                    {show('artistCity') && localizedValue(artist, 'city', locale) && <p className="mt-1 text-xs font-medium text-muted">{localizedValue(artist, 'city', locale)}</p>}
                    {show('artistBio') && (localizedValue(artist, 'bio', locale) ? (
                        <p className="mt-4 line-clamp-3 text-sm leading-7 text-muted">{localizedValue(artist, 'bio', locale)}</p>
                    ) : (
                        <p className="mt-4 text-sm leading-7 text-subtle">{locale === 'en' ? 'Explore this artist’s creative journey and portfolio.' : 'برای آشنایی با مسیر هنری و آثار این هنرمند، پروفایل او را ببینید.'}</p>
                    ))}
                </div>
                {show('artistAction') && <span className={cn("mt-auto flex items-center justify-between border-t border-border pt-4 text-sm font-bold text-terracotta-strong", mediaLayout === "list" && "mt-0 border-0 pt-0")}>
                    <span>{locale === 'en' ? 'View profile' : 'مشاهده پروفایل'}</span>
                    <span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">←</span>
                </span>}
            </Link>
        </article>
    );
}
