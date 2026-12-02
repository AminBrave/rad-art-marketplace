import { useEffect, useMemo, useState } from 'react';
import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchArtistProfile, followArtist, unfollowArtist } from '../api/artists';
import { artistKeys } from '../model/queryKeys';
import { useParams } from 'react-router-dom';
import { useAuth } from '../../../shared/auth';
import { useLanguage } from '../../../shared/i18n';
import { ArtworkCard } from '../../artworks';
import { Avatar, Badge, Breadcrumbs, Button, ButtonLink, Container, EmptyState, ErrorState, Heading, SectionHeader, Text } from '../../../shared/ui';
import { ArtistProfileSkeleton } from '../components/skeletons';
import { localizedValue } from '../../../utils/localizedContent';

const gridClass = 'mt-7 grid min-w-0 max-w-full grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';

/** Number + label read as one figure (proximity); one recipe for every profile statistic. */
function Stat({ value, label, locale }) {
    return (
        <span>
            <strong className="font-extrabold tabular-nums text-ink">{Number(value).toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')}</strong>
            <Text as="span" size="sm" color="muted" className="ms-1.5">{label}</Text>
        </span>
    );
}

export default function ArtistProfilePage() {
    const { slug } = useParams();
    const { user } = useAuth();
    const { t, locale } = useLanguage();
    const queryClient = useQueryClient();
    const [categoryFilter, setCategoryFilter] = useState('');

    const profileQuery = useInfiniteQuery({
        queryKey: artistKeys.profile(slug, user?.id),
        queryFn: ({ pageParam, signal }) => fetchArtistProfile({ slug, pageParam, signal }),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => (
            lastPage.artworks_pagination?.has_more
                ? lastPage.artworks_pagination.next_page
                : undefined
        ),
        enabled: Boolean(slug),
        staleTime: 60_000,
    });

    const pages = useMemo(() => profileQuery.data?.pages ?? [], [profileQuery.data?.pages]);
    const profile = pages[0] ?? null;
    const pagination = pages[pages.length - 1]?.artworks_pagination;
    const allArtworks = useMemo(() => {
        const unique = new Map();
        pages.forEach((page) => (page.artworks ?? []).forEach((artwork) => unique.set(artwork.id, artwork)));
        return [...unique.values()];
    }, [pages]);

    useEffect(() => setCategoryFilter(''), [slug]);

    useEffect(() => {
        if (!profile) return undefined;
        const previousTitle = document.title;
        const descriptionTag = document.querySelector('meta[name="description"]');
        const previousDescription = descriptionTag?.getAttribute('content');
        document.title = localizedValue(profile, 'display_name', locale) + (locale === 'fa' ? ' | هنرمندان راد آرت' : ' | Rad Art Artists');
        if (descriptionTag) descriptionTag.setAttribute('content', localizedValue(profile, 'bio', locale) || (locale === 'en' ? 'Public portfolio of ' + localizedValue(profile, 'display_name', locale) + ' on Rad Art.' : 'پورتفولیوی عمومی ' + profile.display_name + ' در راد آرت؛ آثار تأییدشده و راه ارتباط با هنرمند.'));
        return () => {
            document.title = previousTitle;
            if (descriptionTag) {
                if (previousDescription === null) descriptionTag.removeAttribute('content');
                else descriptionTag.setAttribute('content', previousDescription);
            }
        };
    }, [profile, locale]);

    const portfolioCategories = useMemo(() => {
        const seen = new Map();
        allArtworks.forEach((artwork) => {
            if (artwork.category?.slug && !seen.has(artwork.category.slug)) seen.set(artwork.category.slug, artwork.category);
        });
        return [...seen.values()];
    }, [allArtworks]);
    const visibleArtworks = useMemo(
        () => categoryFilter ? allArtworks.filter((artwork) => artwork.category?.slug === categoryFilter) : allArtworks,
        [allArtworks, categoryFilter],
    );
    const followState = {
        followers_count: profile?.followers_count ?? null,
        is_following: profile?.is_following ?? false,
        is_own_profile: profile?.is_own_profile ?? false,
    };
    const canFollow = Boolean(profile) && ['buyer', 'artist'].includes(user?.role) && !followState.is_own_profile;
    const followMutation = useMutation({
        mutationFn: () => followState.is_following
            ? unfollowArtist({ slug })
            : followArtist({ slug }),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: artistKeys.profilePrefix(slug) }),
    });

    if (profileQuery.isPending) return <ArtistProfileSkeleton />;

    const status = profileQuery.error?.response?.status ?? 0;
    const name = profile ? localizedValue(profile, 'display_name', locale) : '';
    const city = profile ? localizedValue(profile, 'city', locale) : '';
    const bio = profile ? localizedValue(profile, 'bio', locale) : '';
    const hasFollowers = followState.followers_count !== undefined && followState.followers_count !== null;
    const loginState = { from: { pathname: '/artists/' + slug } };

    return (
        <Container as="div" width="wide" className="min-h-[65vh] overflow-x-clip pb-16 pt-8 sm:pt-12">
            <Breadcrumbs items={[{ label: t('خانه'), to: '/' }, { label: t('هنرمندان'), to: '/artists' }, { label: t('پروفایل هنرمند') }]} />

            {profile ? (
                <>
                    <section aria-label={t('پروفایل هنرمند')} className="mt-7 grid min-w-0 gap-6 border-y border-border bg-paper p-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8 sm:p-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:p-10">
                        <div className="flex items-start justify-center sm:justify-start">
                            <Avatar
                                src={profile.avatar_url}
                                alt={profile.avatar_url ? t('تصویر نمایه هنرمند') : ''}
                                fallback={(name || (locale === 'en' ? 'A' : 'ه')).trim().slice(0, 1)}
                                className="aspect-square size-28 border-sand text-5xl text-terracotta-strong sm:size-36 lg:size-44"
                            />
                        </div>
                        <div className="grid min-w-0 content-start gap-4">
                            <div className="flex min-w-0 flex-wrap items-center gap-3">
                                <Heading as="h1" size="xl" className="[overflow-wrap:anywhere]">{name}</Heading>
                                {profile.is_own_profile && <Badge>{t('پروفایل شما')}</Badge>}
                                <Badge variant="success">{t('پورتفولیوی عمومی')}</Badge>
                            </div>
                            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-divider-group py-3">
                                <Stat value={allArtworks.length} label={t('اثر')} locale={locale} />
                                {hasFollowers && <Stat value={followState.followers_count} label={t('دنبال‌کننده')} locale={locale} />}
                                {city && <Text as="span" size="sm" color="muted">{city}</Text>}
                            </div>
                            {bio && <Text size="sm" color="muted" className="whitespace-pre-line break-words leading-8 [overflow-wrap:anywhere]">{bio}</Text>}
                            <div className="flex min-w-0 flex-wrap items-center gap-2">
                                {canFollow && (
                                    <Button disabled={followMutation.isPending} onClick={() => followMutation.mutate()} aria-pressed={Boolean(followState.is_following)} variant={followState.is_following ? 'outline' : 'primary'}>
                                        {followMutation.isPending ? t('در حال به‌روزرسانی…') : followState.is_following ? t('دنبال می‌کنید') : t('دنبال کردن')}
                                    </Button>
                                )}
                                {!user && <ButtonLink to="/login" state={loginState}>{t('دنبال کردن')}</ButtonLink>}
                                {profile.website_url && <ButtonLink variant="outline" href={profile.website_url} target="_blank" rel="noreferrer">{t('وب‌سایت')} ↗</ButtonLink>}
                                {profile.instagram_handle && <ButtonLink variant="outline" href={'https://instagram.com/' + profile.instagram_handle} target="_blank" rel="noreferrer">{t('اینستاگرام')} ↗</ButtonLink>}
                                {user?.role === 'buyer' && <ButtonLink to={'/dashboard/buyer/messages?artist=' + encodeURIComponent(profile.slug)}>{t('ارسال پیام')}</ButtonLink>}
                                {!user && <ButtonLink variant="outline" to="/login" state={loginState}>{t('ورود برای ارتباط')}</ButtonLink>}
                            </div>
                        </div>
                    </section>
                    {user && user.role !== 'buyer' && <Text size="xs" color="muted" className="mt-4">{t('برای ارسال پیام مستقیم، از حساب خریدار استفاده کنید.')}</Text>}
                    {followMutation.isError && <Text role="alert" size="xs" color="danger" className="mt-3">{t('به‌روزرسانی دنبال‌کردن هنرمند انجام نشد. دوباره تلاش کنید.')}</Text>}

                    <section className="mt-12 min-w-0 max-w-full" aria-labelledby="artist-portfolio-heading">
                        <SectionHeader
                            id="artist-portfolio-heading"
                            eyebrow={t('منتخب آثار')}
                            title={t('آثار تأییدشده')}
                            description={t('نگاهی به آثار عمومی و تازه‌ترین تجربه‌های هنری این هنرمند.')}
                            actions={<Text as="span" size="xs" color="muted" className="font-semibold tabular-nums">{allArtworks.length.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')} {t('اثر')}</Text>}
                        />

                        {portfolioCategories.length > 1 && (
                            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={t('فیلتر آثار بر اساس دسته')}>
                                {[{ slug: '', label: t('همه دسته‌ها') }, ...portfolioCategories.map((category) => ({ slug: category.slug, label: localizedValue(category, 'name', locale) }))].map((option) => (
                                    <Button key={option.slug || 'all'} size="sm" variant={categoryFilter === option.slug ? 'contrast' : 'outline'} aria-pressed={categoryFilter === option.slug} onClick={() => setCategoryFilter(option.slug)}>
                                        {option.label}
                                    </Button>
                                ))}
                            </div>
                        )}

                        {visibleArtworks.length ? (
                            <div className={gridClass}>
                                {visibleArtworks.map((item) => <ArtworkCard key={item.id} className="min-w-0 [overflow-wrap:anywhere]" artwork={{ ...item, artist: { display_name: profile.display_name, display_name_en: profile.display_name_en, slug: profile.slug } }} />)}
                            </div>
                        ) : (
                            <EmptyState className="mt-7" title={t(categoryFilter ? 'در این دسته اثری بارگذاری نشده' : 'هنوز اثری برای نمایش وجود ندارد')} description={t('آثار تأییدشده این هنرمند در این بخش نمایش داده می‌شوند.')} />
                        )}
                        {profileQuery.isFetchNextPageError && <ErrorState className="mt-7" title={t('دریافت آثار بیشتر ناموفق بود')} description={t('دریافت آثار بیشتر انجام نشد. دوباره تلاش کنید.')} onRetry={() => profileQuery.fetchNextPage()} />}
                        {pagination?.has_more && (
                            <div className="mt-9 flex justify-center">
                                <Button variant="outline" size="lg" onClick={() => profileQuery.fetchNextPage()} loading={profileQuery.isFetchingNextPage}>
                                    {profileQuery.isFetchingNextPage ? t('در حال دریافت…') : t('نمایش آثار بیشتر')}
                                </Button>
                            </div>
                        )}
                    </section>
                </>
            ) : (
                <section className="mt-8 grid gap-3 border border-border bg-paper p-8">
                    <Heading as="h1" size="lg">{t(status === 403 ? 'دسترسی به پروفایل مجاز نیست' : 'پروفایل در دسترس نیست')}</Heading>
                    <Text size="sm" color="muted">{t('این پروفایل وجود ندارد یا نمایش عمومی آن غیرفعال شده است.')}</Text>
                    {profileQuery.isError && status !== 403 && status !== 404 && (
                        <Text role="alert" size="sm" color="danger">{t('ارتباط با سرور برقرار نشد.')} <Button variant="ghost" onClick={() => profileQuery.refetch()} className="inline min-h-0 p-0 underline">{t('تلاش دوباره')}</Button></Text>
                    )}
                </section>
            )}
        </Container>
    );
}
