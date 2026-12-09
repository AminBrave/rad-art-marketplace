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
    const show = (key) => mediaDetails[key] !== false;
    const showEyebrow = show('artistEyebrow');
    const showName = show('artistName');
    const showCity = show('artistCity') && Boolean(localizedValue(artist, 'city', locale));
    const showBio = show('artistBio');
    const showAction = show('artistAction');
    const showInformation = showEyebrow || showName || showCity || showBio || showAction;

    return (
        <article data-card-design={mediaDesign}
            className={cn('group relative h-full min-w-0 overflow-hidden bg-paper transition-colors duration-300', showInformation && mediaDesign === 'classic' && 'border border-border hover:border-terracotta', showInformation && mediaDesign === 'editorial' && 'border-s-2 border-terracotta bg-surface-muted/50', mediaDesign === 'minimal' && 'border-0', showInformation && mediaLayout === 'list' && 'flex flex-row items-center gap-4 p-3 sm:gap-6', showInformation && mediaLayout === 'list' && mediaDesign === 'editorial' && 'border-s-2 border-terracotta', showInformation && mediaLayout === 'list' && mediaDesign === 'minimal' && 'p-2', className)}>
            <Link to={artist.slug ? `/artists/${artist.slug}` : '/artists'} aria-label={`${locale === 'en' ? 'View artist profile: ' : 'مشاهده پروفایل هنرمند: '}${name}`} className={cn("flex h-full min-w-0 flex-col bg-paper outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus", showInformation && "p-5 sm:p-6", showInformation && mediaLayout === "list" && "h-auto flex-1 flex-row items-center gap-4 p-0 sm:gap-6", showInformation && mediaDesign === "editorial" && mediaLayout !== "list" && "p-6 sm:p-7", showInformation && mediaDesign === "minimal" && "p-4 sm:p-5")}>
                <div className={cn('flex items-start gap-4', showInformation ? 'justify-between' : 'justify-start')}>
                    <div className={cn("h-16 w-16 shrink-0 overflow-hidden border border-sand bg-surface-muted text-2xl font-black text-terracotta-strong transition-colors duration-300 group-hover:border-ink", mediaLayout === "list" && "h-20 w-20 sm:h-24 sm:w-24", mediaDesign === "editorial" && "h-20 w-20 rounded-full border-2 border-paper shadow-sm", mediaDesign === "minimal" && "h-14 w-14 border-0")} aria-hidden="true">
                        {artist.avatar_url ? <MediaImage src={artist.avatar_url} alt="" className="h-full w-full" imageClassName="object-cover" /> : <div className="grid h-full w-full place-items-center">{initial}</div>}
                    </div>
                    {showEyebrow && <span className="pt-1 text-[11px] font-semibold tracking-wide text-subtle">{locale === 'en' ? 'RAD ART ARTIST' : 'هنرمند راد آرت'}</span>}
                </div>
                {showInformation && <div className={cn("mt-5 min-w-0 flex-1", mediaLayout === "list" && "mt-0", mediaDesign === "minimal" && mediaLayout !== "list" && "mt-4")}>
                    {showName && <h3 className="text-lg font-black leading-8 text-ink transition-colors group-hover:text-terracotta-strong">{name}</h3>}
                    {showCity && localizedValue(artist, 'city', locale) && <p className="mt-1 text-xs font-medium text-muted">{localizedValue(artist, 'city', locale)}</p>}
                    {showBio && (localizedValue(artist, 'bio', locale) ? (
                        <p className="mt-4 line-clamp-3 text-sm leading-7 text-muted">{localizedValue(artist, 'bio', locale)}</p>
                    ) : (
                        <p className="mt-4 text-sm leading-7 text-subtle">{locale === 'en' ? 'Explore this artist’s creative journey and portfolio.' : 'برای آشنایی با مسیر هنری و آثار این هنرمند، پروفایل او را ببینید.'}</p>
                    ))}
                </div>}
                {showAction && <span className={cn("mt-auto flex items-center justify-between border-t border-border pt-4 text-sm font-bold text-terracotta-strong", mediaLayout === "list" && "mt-0 border-0 pt-0")}>
                    <span>{locale === 'en' ? 'View profile' : 'مشاهده پروفایل'}</span>
                    <span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">←</span>
                </span>}
            </Link>
        </article>
    );
}
