import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchArtworkBySlug } from '../api/artworks';
import { artworkKeys } from '../model/queryKeys';
import { useParams } from 'react-router-dom';
import { useAuth } from '../../../shared/auth';
import { useLanguage } from '../../../shared/i18n';
import ArtworkEngagement from '../components/ArtworkEngagement';
import { ArtworkCard } from '../components/ArtworkCard';
import { Breadcrumbs, Button, ButtonLink, Container, Frame, Heading, MediaImage, SectionHeader, Text, TextLink } from '../../../shared/ui';
import { ArtworkDetailSkeleton } from '../components/skeletons';
import { formatArtworkPrice } from '../../../utils/formatArtworkPrice';
import { localizedValue } from '../../../utils/localizedContent';

const availabilityLabels = {
    available: 'قابل استعلام از هنرمند',
    sold: 'فروخته‌شده',
    not_for_sale: 'برای فروش ارائه نشده',
};

/** One fact in the artwork file: label above value (proximity), same recipe everywhere. */
function Fact({ label, children }) {
    return (
        <div>
            <dt className="rd-type-caption text-muted">{label}</dt>
            <dd className="rd-type-small mt-1 font-semibold text-ink">{children}</dd>
        </div>
    );
}

function ArtworkImage({ artwork }) {
    const { locale } = useLanguage();
    return (
        <Frame className="border-ink p-3 sm:p-6 lg:p-8">
            <MediaImage
                src={artwork.image_url}
                alt={localizedValue(artwork, 'title', locale)}
                variant="detail"
                className="h-full max-h-[78vh] w-full"
                imageClassName="object-contain"
                loading="eager"
                fetchPriority="high"
                decoding="async"
            />
        </Frame>
    );
}

export default function ArtworkDetailPage() {
    const { slug } = useParams();
    const { user } = useAuth();
    const { t, locale } = useLanguage();
    const artworkQuery = useQuery({
        queryKey: artworkKeys.detail(slug, user?.id),
        queryFn: ({ signal }) => fetchArtworkBySlug({ slug, signal }),
        enabled: Boolean(slug),
        staleTime: 60_000,
    });
    const artwork = artworkQuery.data ?? null;
    const loading = artworkQuery.isPending;
    const status = artworkQuery.error?.response?.status ?? 0;

    useEffect(() => {
        if (!artwork) return undefined;
        const previousTitle = document.title;
        const descriptionTag = document.querySelector('meta[name="description"]');
        const previousDescription = descriptionTag?.getAttribute('content');
        document.title = localizedValue(artwork, 'title', locale) + (locale === 'en' ? ' | Rad Art' : ' | راد آرت');
        if (descriptionTag) descriptionTag.setAttribute('content', localizedValue(artwork, 'description', locale) || (locale === 'en' ? localizedValue(artwork, 'title', locale) + ' by ' + localizedValue(artwork.artist, 'display_name', locale) : 'اثر ' + artwork.title + ' از ' + (artwork.artist?.display_name || 'هنرمندان راد آرت') + '؛ جزئیات اثر و راه ارتباط با هنرمند.'));
        return () => {
            document.title = previousTitle;
            if (descriptionTag) {
                if (previousDescription === null) descriptionTag.removeAttribute('content');
                else descriptionTag.setAttribute('content', previousDescription);
            }
        };
    }, [artwork, locale]);

    if (loading) return <ArtworkDetailSkeleton />;

    const title = artwork ? localizedValue(artwork, 'title', locale) : '';
    const description = artwork ? localizedValue(artwork, 'description', locale) : '';

    return (
        <Container as="div" width="wide" className="min-h-[65vh] py-10 lg:py-14">
            <Breadcrumbs items={[{ label: t('خانه'), to: '/' }, { label: t('گالری آثار'), to: '/artworks' }, { label: t('جزئیات اثر') }]} />
            {!artwork ? (
                <section className="mt-8 grid gap-3 border-y border-ink px-5 py-8 sm:px-8">
                    <Heading as="h1" size="lg">{t(status === 403 ? 'دسترسی به این اثر مجاز نیست' : 'اثر در دسترس نیست')}</Heading>
                    <Text size="sm" color="muted">{t(status === 403 ? 'سرور اجازه مشاهده این اثر را صادر نکرد.' : 'این اثر وجود ندارد یا هنوز برای نمایش عمومی تأیید نشده است.')}</Text>
                    {artworkQuery.isError && status !== 403 && status !== 404 && (
                        <Text role="alert" size="sm" color="danger">
                            {t('ارتباط با سرور برقرار نشد.')} <Button variant="ghost" onClick={() => artworkQuery.refetch()} className="inline min-h-0 p-0 underline">{t('تلاش دوباره')}</Button>
                        </Text>
                    )}
                    <TextLink to="/artworks" className="w-fit">{t('بازگشت به گالری')}</TextLink>
                </section>
            ) : (
                <>
                    <article className="mt-8 grid items-start gap-8 lg:grid-cols-[1.15fr_.85fr] lg:gap-12">
                        <div className="grid min-w-0 gap-3">
                            <ArtworkImage artwork={artwork} />
                            <Text size="xs" color="muted">{t('تصویر اثر با حفظ نسبت و جزئیات اصلی نمایش داده شده است.')}</Text>
                        </div>
                        <div className="grid gap-4 border-y border-ink py-6 sm:py-9 lg:sticky lg:top-28 lg:border-y-0 lg:py-2">
                            <div className="grid gap-2">
                                <Text size="xs" color="accent" className="font-bold">{t('پرونده اثر')} / {localizedValue(artwork.category, 'name', locale)}</Text>
                                <Heading as="h1" size="xl">{title}</Heading>
                                <TextLink to={'/artists/' + artwork.artist.slug} className="w-fit underline">{localizedValue(artwork.artist, 'display_name', locale)}</TextLink>
                            </div>
                            {description && <Text size="sm" color="muted" className="whitespace-pre-line leading-9">{description}</Text>}
                            <dl className="grid grid-cols-2 gap-x-5 gap-y-6 border-y border-border py-7">
                                {localizedValue(artwork, 'city', locale) && <Fact label={t('شهر محل اثر')}>{localizedValue(artwork, 'city', locale)}</Fact>}
                                {artwork.medium && <Fact label={t('تکنیک / مواد')}>{t(artwork.medium)}</Fact>}
                                {artwork.dimensions && <Fact label={t('ابعاد')}>{artwork.dimensions}</Fact>}
                                {artwork.year && <Fact label={t('سال خلق')}>{artwork.year.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')}</Fact>}
                                <Fact label={t('قیمت')}>{formatArtworkPrice(artwork.price, locale)}</Fact>
                            </dl>
                            <Text size="sm" color="muted" className="inline-flex items-center gap-2">
                                <span aria-hidden="true" className="size-2 bg-olive" />{t('وضعیت')}: {t(availabilityLabels[artwork.availability] ?? 'وضعیت اعلام نشده')}
                            </Text>
                            {user?.role === 'buyer' && (
                                <ButtonLink variant="contrast" size="lg" className="w-fit" to={'/dashboard/buyer/messages?artist=' + encodeURIComponent(artwork.artist.slug) + '&artwork=' + encodeURIComponent(artwork.slug)}>
                                    {t('پیام مستقیم درباره این اثر')}
                                </ButtonLink>
                            )}
                            {!user && <TextLink to="/login" state={{ from: { pathname: '/artworks/' + slug } }} className="w-fit underline">{t('برای ارسال پیام مستقیم وارد شوید')}</TextLink>}
                            {user && user.role !== 'buyer' && <Text size="xs" color="muted">{t('ارسال پیام مستقیم از حساب خریدار امکان‌پذیر است.')}</Text>}
                        </div>
                    </article>
                    {typeof artwork.likes_count === 'number' && typeof artwork.comments_count === 'number' && (
                        <ArtworkEngagement artwork={artwork} slug={slug} />
                    )}
                    {artwork.related_artworks?.length > 0 && (
                        <section className="mt-16 lg:mt-20">
                            <SectionHeader
                                eyebrow={t('ادامه مسیر کشف')}
                                title={t('آثار مرتبط')}
                                description={t('آثاری از همین دسته یا همین هنرمند')}
                                actions={<TextLink to="/artworks">{t('مشاهده همه آثار')}</TextLink>}
                            />
                            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{artwork.related_artworks.map((item) => <ArtworkCard key={item.id} artwork={item} />)}</div>
                        </section>
                    )}
                </>
            )}
        </Container>
    );
}
