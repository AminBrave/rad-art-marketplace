import { Link } from 'react-router-dom';
import { useLanguage } from '../../../shared/i18n';
import { localizedValue } from '../../../utils/localizedContent';
import { Avatar, ForwardIcon, Heading, Text } from '../../../shared/ui';
import { cn } from '../../../lib/utils';

export function ArtistCard({ artist, className }) {
    const { t, locale } = useLanguage();
    if (!artist) return null;
    const name = localizedValue(artist, 'display_name', locale) || artist.name || t('هنرمند');
    const city = localizedValue(artist, 'city', locale);
    const bio = localizedValue(artist, 'bio', locale);

    return (
        <article className={cn('group min-w-0 border border-border bg-paper transition-colors hover:border-terracotta', className)}>
            <Link to={artist.slug ? `/artists/${artist.slug}` : '/artists'} className="flex h-full flex-col gap-5 p-5 no-underline sm:p-6">
                <div className="flex items-start justify-between gap-4">
                    <Avatar src={artist.avatar_url} fallback={name.trim().slice(0, 1)} className="size-16 border-sand text-2xl text-terracotta-strong transition-colors group-hover:border-ink" />
                    <Text as="span" size="xs" color="subtle">{t('هنرمند راد آرت')}</Text>
                </div>
                <div className="grid flex-1 content-start gap-1">
                    <Heading as="h3" size="md" className="transition-colors group-hover:text-terracotta-strong">{name}</Heading>
                    {city && <Text size="xs" color="muted">{city}</Text>}
                    <Text size="sm" color={bio ? 'muted' : 'subtle'} className={cn('mt-3', bio && 'line-clamp-3')}>
                        {bio || t('برای آشنایی با مسیر هنری و آثار این هنرمند، پروفایل او را ببینید.')}
                    </Text>
                </div>
                <div className="flex items-center justify-between border-t border-border pt-4">
                    <Text as="span" size="sm" color="accent" className="font-bold">{t('مشاهده پروفایل')}</Text>
                    <ForwardIcon className="text-terracotta-strong" />
                </div>
            </Link>
        </article>
    );
}
