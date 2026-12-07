import { useQuery } from '@tanstack/react-query';
import { httpClient } from '../shared/api';
import { Link } from 'react-router-dom';
import { useLanguage } from './LanguageContext';
import { Band, ButtonLink, CaptionPlate, Card, EmptyState, ErrorState, ForwardIcon, Frame, Heading, LinkTile, MediaImage, SectionHeader, Skeleton, Text, TextLink } from '../shared/ui';
import { ArtworkCard, ArtworkCardSkeleton } from '../features/artworks';
import { ArtistCard, ArtistCardSkeleton } from '../features/artists';
import { localizedValue } from '../utils/localizedContent';

const discoverySteps = [
    { title: 'کشف', description: 'در میان آثار تأییدشده جست‌وجو کنید و مسیرهای تازه‌ای برای دیدن پیدا کنید.' },
    { title: 'شناخت', description: 'با هنرمندان مستقل، نگاه شخصی و جهان تصویری آن‌ها آشنا شوید.' },
    { title: 'ارتباط', description: 'برای گفت‌وگو درباره یک اثر یا هنرمند، مسیر ارتباط را آغاز کنید.' },
];

const gridClass = 'mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3';
const range = (n) => Array.from({ length: n }, (_, i) => i);

/** One fetch recipe for every home-page list (was five copy-pasted useQuery blocks). */
function useHomeList(name, url, params, staleTime = 60_000) {
    return useQuery({
        queryKey: ['home', name],
        queryFn: async ({ signal }) => (await httpClient.get(url, { params, signal })).data.data ?? [],
        staleTime,
    });
}

/** Wall: the hero shows one approved work, framed, with its caption plate. */
function HeroWall({ artwork, locale }) {
    const { t } = useLanguage();
    if (!artwork) {
        return <Frame className="w-full" />;
    }
    const title = localizedValue(artwork, 'title', locale);
    return (
        <Link to={`/artworks/${artwork.slug}`} className="group grid gap-4 no-underline">
            <Frame>
                <MediaImage src={artwork.image_url} alt={title} className="h-full w-full" imageClassName="object-contain" loading="eager" fetchPriority="high" />
            </Frame>
            <CaptionPlate
                eyebrow={t('تازه در گالری')}
                title={title}
                subtitle={localizedValue(artwork.artist, 'display_name', locale) || t('هنرمند راد آرت')}
                trailing={<Text as="span" size="sm" color="accent" className="inline-flex items-center gap-2 font-bold">{t('مشاهده اثر')}<ForwardIcon size={16} /></Text>}
            />
        </Link>
    );
}

function ArtistSpotlight({ artist, locale }) {
    const { t } = useLanguage();
    const name = localizedValue(artist, 'display_name', locale);
    return (
        <Card as="article" className="rd-tone-hero mt-8 grid overflow-hidden sm:grid-cols-[minmax(0,1fr)_14rem]">
            <div className="grid min-w-0 content-center gap-3 p-6 sm:p-8">
                <Text size="xs" color="accent" className="font-bold">{t('هنرمند منتخب')}</Text>
                <Heading as="h3" size="lg">{name}</Heading>
                {localizedValue(artist, 'city', locale) && <Text size="xs" color="muted">{localizedValue(artist, 'city', locale)}</Text>}
                <Text size="sm" color="muted" className="max-w-2xl">{localizedValue(artist, 'bio', locale) || t('پورتفولیوی عمومی این هنرمند را ببینید و با آثار تأییدشده او آشنا شوید.')}</Text>
                <ButtonLink to={`/artists/${artist.slug}`} variant="outline" className="mt-2 w-fit">{t('ورود به پورتفولیو')}<ForwardIcon size={16} /></ButtonLink>
            </div>
            <div aria-hidden="true" className="grid min-h-40 place-items-center border-t border-border bg-paper/40 text-5xl font-extrabold text-terracotta-strong sm:border-s sm:border-t-0">
                {(name || (locale === 'en' ? 'A' : 'ه')).trim().slice(0, 1)}
            </div>
        </Card>
    );
}

export default function HomePage() {
    const { t, locale } = useLanguage();
    const artworksQuery = useHomeList('artworks', '/api/v1/artworks', { per_page: 7, sort: 'newest' });
    const categoriesQuery = useHomeList('categories', '/api/v1/categories', undefined, 5 * 60_000);
    const artistsQuery = useHomeList('artists', '/api/v1/artists', { per_page: 3 });
    const collectionsQuery = useHomeList('collections', '/api/v1/collections', { per_page: 3 });
    const featuredQuery = useHomeList('featured-artists', '/api/v1/featured-artists');

    const artworks = artworksQuery.data ?? [];
    const categories = categoriesQuery.data ?? [];
    const artists = artistsQuery.data ?? [];
    const collections = collectionsQuery.data ?? [];
    const featured = featuredQuery.data ?? [];
    // Keep each section's loading state local: a slow secondary request must not
    // replace already-loaded artwork or artist content with unrelated skeletons.
    const artworksLoading = artworksQuery.isPending || (artworksQuery.isFetching && !artworksQuery.data);
    const categoriesLoading = categoriesQuery.isPending;
    const artistsLoading = artistsQuery.isPending;
    const failed = artworksQuery.isError && !artworksQuery.data && !artworksLoading;
    const [hero, ...recent] = artworks;

    return (
        <div className="w-full min-w-0">
            <Band tone="hero" space="lg" aria-labelledby="home-hero-title">
                <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16">
                    <div className="grid min-w-0 content-center gap-6 max-lg:order-2">
                        <Heading as="h1" size="display" id="home-hero-title">
                            {t('هر اثر، آغاز یک نگاه تازه.')}
                        </Heading>
                        <Text size="lg" color="muted" className="max-w-xl">
                            {t('راد آرت جایی برای مکث، کشف آثار هنری مستقل، شناخت هنرمندان و شکل‌گرفتن گفت‌وگوهایی تازه درباره هنر است.')}
                        </Text>
                        <div className="flex flex-wrap items-center gap-3">
                            <ButtonLink to="/artworks" variant="contrast" size="lg">{t('ورود به گالری آثار')}<ForwardIcon size={17} /></ButtonLink>
                            <ButtonLink to="/artists" variant="outline" size="lg">{t('آشنایی با هنرمندان')}</ButtonLink>
                        </div>
                        <Text size="xs" color="muted">{t('نمایش عمومی به آثار تأییدشده و پروفایل‌های عمومی محدود است.')}</Text>
                    </div>
                    <div className="mx-auto w-full max-w-md min-w-0 max-lg:order-1"><HeroWall artwork={hero} locale={locale} /></div>
                </div>
            </Band>

            {/* A genuine sequence, so numbering carries meaning here. */}
            <Band tone="muted" aria-label={t('چطور در راد آرت کشف کنیم')} containerClassName="grid gap-4 sm:grid-cols-3">
                {discoverySteps.map((step, index) => (
                    <Card as="li" key={step.title} className="list-none p-5 sm:p-6">
                        <Text as="span" size="xs" color="accent" className="font-bold">{index + 1}</Text>
                        <Heading as="h2" size="md" className="mt-1">{t(step.title)}</Heading>
                        <Text size="sm" color="muted" className="mt-2">{t(step.description)}</Text>
                    </Card>
                ))}
            </Band>

            <Band aria-labelledby="recent-works-title">
                <SectionHeader id="recent-works-title" title={t('تازه در گالری')} description={t('آثاری که به‌تازگی برای نمایش عمومی تأیید شده‌اند.')}
                    actions={<TextLink to="/artworks">{t('دیدن همه آثار')}<ForwardIcon size={16} /></TextLink>} />
                {failed ? <ErrorState className="mt-8" title={t('دریافت محتوای گالری ممکن نشد')} description={t('برای دریافت دوباره تلاش کنید.')} onRetry={() => artworksQuery.refetch()} />
                    : artworksLoading ? <div className={gridClass}>{range(6).map((i) => <ArtworkCardSkeleton key={i} />)}</div>
                    : recent.length ? <div className={gridClass}>{recent.map((item) => <ArtworkCard key={item.id} artwork={item} />)}</div>
                    : <EmptyState className="mt-8" title={t('هنوز اثر دیگری برای نمایش نیست')} description={t('آثار تازه پس از تأیید در این بخش قرار می‌گیرند.')} />}
            </Band>

            <Band tone="paper" aria-labelledby="categories-title">
                <SectionHeader id="categories-title" title={t('از کجا شروع کنیم؟')} description={t('دسته‌بندی‌های فعال گالری را مرور کنید و به جهان هر شاخه هنری وارد شوید.')} />
                <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {categoriesLoading ? range(4).map((i) => <Skeleton key={i} height={null} className="h-32 w-full" />)
                        : categories.length ? categories.slice(0, 8).map((c) => <LinkTile key={c.id} to={`/artworks?category=${encodeURIComponent(c.slug)}`} title={localizedValue(c, 'name', locale)} />)
                        : <Text size="sm" color="muted">{t('دسته‌بندی فعالی برای نمایش وجود ندارد.')}</Text>}
                </div>
            </Band>

            <Band aria-labelledby="artists-title">
                <SectionHeader id="artists-title" title={t('هنرمندان، فراتر از آثار')} description={t('با هنرمندانی آشنا شوید که پروفایل عمومی خود را در راد آرت منتشر کرده‌اند.')}
                    actions={<TextLink to="/artists">{t('دیدن همه هنرمندان')}<ForwardIcon size={16} /></TextLink>} />
                {artistsLoading ? <div className="mt-8 grid gap-4 sm:grid-cols-3">{range(3).map((i) => <ArtistCardSkeleton key={i} />)}</div>
                    : artists.length ? <div className="mt-8 grid gap-4 sm:grid-cols-3">{artists.map((a) => <ArtistCard key={a.id} artist={a} />)}</div>
                    : <Text size="sm" color="muted" className="mt-6">{t('هنرمندان دارای پروفایل عمومی در این بخش معرفی می‌شوند.')}</Text>}
                {artists[0] && <ArtistSpotlight artist={artists[0]} locale={locale} />}
            </Band>

            {(collections.length > 0 || featured.length > 0) && (
                <Band tone="muted" aria-label={t('مجموعه‌ها و هنرمندان منتخب')} containerClassName="grid gap-14">
                    {collections.length > 0 && (
                        <div>
                            <SectionHeader title={t('روایت‌هایی از نگاه سردبیر')} description={t('مجموعه‌هایی برای دیدن آثار در کنار یکدیگر و کشف ارتباط‌های تازه.')}
                                actions={<TextLink to="/collections">{t('همه مجموعه‌ها')}<ForwardIcon size={16} /></TextLink>} />
                            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {collections.slice(0, 3).map((item) => (
                                    <LinkTile key={item.id} to={`/collections/${item.slug}`} className="min-h-56"
                                        eyebrow={`${item.artwork_count} ${t('اثر منتخب')}`}
                                        title={localizedValue(item, 'title', locale)}
                                        description={localizedValue(item, 'intro', locale) || (locale === 'en' ? 'A selection of approved Rad Art works.' : 'انتخابی از آثار تأییدشده راد آرت')}
                                        footer={<>{t('مشاهده مجموعه')}<ForwardIcon size={14} /></>} />
                                ))}
                            </div>
                        </div>
                    )}
                    {featured.length > 0 && (
                        <div>
                            <SectionHeader level={2} title={t('صداهای منتخب')} />
                            <div className="mt-6 grid gap-4 sm:grid-cols-3">
                                {featured.slice(0, 3).map((item) => (
                                    <LinkTile key={item.id} to={`/artists/${item.artist.slug}`} title={localizedValue(item.artist, 'display_name', locale)}
                                        description={item.editorial_intro_en && locale === 'en' ? item.editorial_intro_en : item.editorial_intro || localizedValue(item.artist, 'bio', locale) || t('با پورتفولیوی این هنرمند آشنا شوید.')} />
                                ))}
                            </div>
                        </div>
                    )}
                </Band>
            )}

            <Band tone="hero" space="lg" containerClassName="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
                <div className="grid max-w-3xl gap-3">
                    <Heading as="h2" size="title">{t('جهان هنری خود را با دیگران به اشتراک بگذارید.')}</Heading>
                    <Text size="sm" color="muted">{t('هنرمندان می‌توانند حساب بسازند، پروفایل خود را تکمیل کنند و آثارشان را برای بررسی ارسال کنند.')}</Text>
                </div>
                <ButtonLink to="/register" variant="contrast" size="lg">{t('شروع به‌عنوان هنرمند')}<ForwardIcon size={17} /></ButtonLink>
            </Band>
        </div>
    );
}
