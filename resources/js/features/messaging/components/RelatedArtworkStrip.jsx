import { Button, ButtonLink, MediaImage, Text } from '../../../shared/ui';
import { Image as ImageIcon } from 'lucide-react';
import { useLanguage } from '../../../shared/i18n';
import { localizedValue } from '../../../utils/localizedContent';

const chipClass = 'h-auto min-h-9 min-w-0 max-w-48 justify-start gap-1.5 py-1 ps-1 pe-2.5 text-xs font-semibold leading-tight hover:bg-surface';

export default function RelatedArtworkStrip({ contexts, role, onSelectArtwork }) {
    const { t, locale } = useLanguage();
    const artworks = (contexts ?? [])
        .filter((context) => context.artwork?.slug)
        .map((context) => context.artwork);

    if (!artworks.length) return null;

    return (
        <div className="flex w-full min-w-0 items-center gap-2 border-t border-border bg-surface-muted px-5 py-2 max-md:px-2.5">
            <Text as="span" size="xs" color="muted" className="shrink-0 font-semibold">{t('آثار مرتبط:')}</Text>
            <div className="flex min-w-0 flex-1 flex-row items-center gap-1.5 overflow-x-auto overflow-y-hidden py-0.5 [scrollbar-width:none] [overscroll-behavior-inline:contain]" role="list" aria-label={t('آثار مرتبط')}>
                {artworks.map((artwork) => {
                    const title = localizedValue(artwork, 'title', locale);
                    const content = (
                        <>
                            <span className="relative inline-flex size-7 shrink-0 items-center justify-center overflow-hidden bg-border text-muted">
                                {artwork.image_url
                                    ? <MediaImage src={artwork.image_url} alt="" className="size-full" imageClassName="object-contain" loading="lazy" decoding="async" />
                                    : <ImageIcon size={15} aria-hidden="true" />}
                            </span>
                            <span className="max-w-30 truncate">{title}</span>
                            {role === 'buyer' && <span className="border-s border-border ps-1.5 text-terracotta-strong">{t('پاسخ')}</span>}
                        </>
                    );

                    return role === 'buyer' ? (
                        <Button key={artwork.slug} variant="outline" role="listitem" onClick={() => onSelectArtwork(artwork)} aria-label={t('ارسال پیام درباره ') + title} className={chipClass}>{content}</Button>
                    ) : (
                        <ButtonLink key={artwork.slug} variant="outline" role="listitem" to={'/artworks/' + artwork.slug} className={chipClass}>{content}</ButtonLink>
                    );
                })}
            </div>
        </div>
    );
}
