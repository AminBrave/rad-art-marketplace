import { Link } from 'react-router-dom';
import { formatArtworkPrice } from '../../../utils/formatArtworkPrice';
import { useLanguage } from '../../../shared/i18n';
import { localizedValue } from '../../../utils/localizedContent';
import { CaptionPlate, ForwardIcon, Frame, MediaImage } from '../../../shared/ui';
import { cn } from '../../../lib/utils';

/** Domain card = shared Frame (the mat) + CaptionPlate (the wall label). No bespoke styling. */
export function ArtworkCard({ artwork, className }) {
    const { t, locale } = useLanguage();
    if (!artwork) return null;
    const title = localizedValue(artwork, 'title', locale) || t('اثر هنری');
    const category = localizedValue(artwork.category, 'name', locale);
    const artist = localizedValue(artwork.artist, 'display_name', locale) || artwork.artist?.name;

    return (
        <article className={cn('group min-w-0', className)}>
            <Link to={`/artworks/${artwork.slug}`} className="grid gap-4 no-underline">
                <Frame className="transition-colors group-hover:border-terracotta">
                    <MediaImage src={artwork.image_url} alt={title} variant="card" className="size-full" imageClassName="object-contain" />
                </Frame>
                <CaptionPlate
                    className="border-b border-border pb-4 transition-colors group-hover:border-terracotta"
                    eyebrow={category}
                    title={title}
                    subtitle={artist}
                    meta={formatArtworkPrice(artwork.price, locale)}
                    trailing={<ForwardIcon className="text-subtle" />}
                />
            </Link>
        </article>
    );
}
