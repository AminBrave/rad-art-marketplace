import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchArtworkBySlug } from '../api/artworks';
import { artworkKeys } from '../model/queryKeys';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../../../shared/auth';
import { useLanguage } from '../../../shared/i18n';
import ArtworkEngagement from '../components/ArtworkEngagement';
import { ArtworkCard } from '../components/ArtworkCard';
import { MediaImage, Container, Button, MediaCollection } from '../../../shared/ui';
import { ArtworkDetailSkeleton } from '../components/skeletons';
import { formatArtworkPrice } from '../../../utils/formatArtworkPrice';
import { localizedValue } from '../../../utils/localizedContent';

function ArtworkImage({ artwork }) {
    const { locale } = useLanguage();
    return (
        <div className="relative flex aspect-artwork items-center justify-center overflow-hidden border border-ink bg-[linear-gradient(145deg,var(--color-surface-muted),var(--color-paper))] p-3 sm:p-6 lg:p-8">
            <span aria-hidden="true" className="absolute inset-3 border border-ink/15 sm:inset-5" />
            <MediaImage
                src={artwork.image_url}
                alt={localizedValue(artwork, 'title', locale)}
                variant="detail"
                className="h-full max-h-[78vh] w-full"
                imageClassName="object-cover"
                loading="eager"
                fetchPriority="high"
                decoding="async"
            />
        </div>
    );
}

function availabilityLabel(value, t) {
    if (value === 'available') return t('artworks.askArtist');
    if (value === 'sold') return t('artworks.sold');
    if (value === 'not_for_sale') return t('artworks.notForSale');
    return t('artworks.statusNotSpecified');
}

export default function ArtworkDetailPage() {
    const { slug } = useParams();
    const { user } = useAuth();
    const { t, locale } = useLanguage();
    const artworkTypeLabels = {
        painting_drawing: t('artworks.types.paintingDrawing'), sculpture_3d: t('artworks.types.sculpture3d'),
        photography: t('artworks.types.photography'), digital_art: t('artworks.types.digitalArt'),
        textile_fiber: t('artworks.types.textileFiber'), installation_mixed_media: t('artworks.types.installationMixedMedia'),
    };
    const specificationFieldLabels = {
        technique: t('artworks.specificationFields.technique'), support: t('artworks.specificationFields.support'),
        materials: t('artworks.specificationFields.materials'), width_cm: t('artworks.specificationFields.widthCm'),
        height_cm: t('artworks.specificationFields.heightCm'), depth_cm: t('artworks.specificationFields.depthCm'),
        weight_kg: t('artworks.specificationFields.weightKg'), framed: t('artworks.specificationFields.framed'),
        process: t('artworks.specificationFields.process'), print_size: t('artworks.specificationFields.printSize'),
        edition_size: t('artworks.specificationFields.editionSize'), edition_number: t('artworks.specificationFields.editionNumber'),
        software: t('artworks.specificationFields.software'), file_format: t('artworks.specificationFields.fileFormat'),
        width_px: t('artworks.specificationFields.widthPx'), height_px: t('artworks.specificationFields.heightPx'),
        fibers: t('artworks.specificationFields.fibers'), site_requirements: t('artworks.specificationFields.siteRequirements'),
    };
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

    return (
        <div className="w-full min-h-[65vh]">
            {!artwork ? (
                <Container as="section" width="wide">
                <section className="border-y border-ink bg-transparent px-5 py-8 sm:px-8">
                    <h1 className="text-2xl font-black">{status === 403 ? t('artworks.accessDenied') : t('artworks.unavailable')}</h1>
                    <p className="mt-3 text-sm leading-7 text-muted">{status === 403 ? t('artworks.accessDeniedDescription') : t('artworks.unavailableDescription')}</p>
                    {artworkQuery.isError && status !== 403 && status !== 404 && <p role="alert" className="mt-3 text-sm text-danger">{t("artworks.couldNotConnectToTheServer")} <Button variant="ghost" type="button" onClick={() => artworkQuery.refetch()} className="inline p-0 font-bold underline">{t("artworks.tryAgain")}</Button></p>}
                    <Link to="/artworks" className="mt-5 inline-block font-bold text-terracotta-strong underline">{t("artworks.backToGallery")}</Link>
                </section>
                </Container>
            ) : (
                <>
                    <Container as="section" width="wide">
                    <article className="grid items-start gap-8 lg:grid-cols-[1.15fr_.85fr] lg:gap-12">
                        <div className="min-w-0">
                            <ArtworkImage artwork={artwork} />
                            <p className="mt-3 text-xs leading-6 text-muted">{t("artworks.theArtworkImageIsShownAtItsOriginalAspectRatio")}</p>
                        </div>
                        <div className="border-y border-ink bg-transparent py-6 sm:py-9 lg:sticky lg:top-28 lg:border-y-0 lg:py-2">
                            <p className="text-[11px] font-extrabold tracking-[.14em] text-terracotta-strong">{t("artworks.artworkDetails")} <span className="mx-1 text-subtle">/</span> {localizedValue(artwork.category, 'name', locale)}</p>
                            <h1 className="mt-3 text-3xl font-black leading-relaxed tracking-tight sm:text-4xl">{localizedValue(artwork, 'title', locale)}</h1>
                            <Link to={'/artists/' + artwork.artist.slug} className="mt-3 inline-block text-sm font-semibold text-terracotta-strong underline">{localizedValue(artwork.artist, 'display_name', locale)}</Link>
                            {localizedValue(artwork, 'description', locale) && <p className="mt-7 whitespace-pre-line text-sm leading-9 text-muted">{localizedValue(artwork, 'description', locale)}</p>}
                            <dl className="mt-8 grid grid-cols-2 gap-x-5 gap-y-6 border-y border-border py-7 text-sm">
                                {localizedValue(artwork, 'city', locale) && <div><dt className="text-xs text-muted">{t("artworks.artworkCity")}</dt><dd className="mt-1 font-semibold">{localizedValue(artwork, 'city', locale)}</dd></div>}
                                {artwork.medium && <div><dt className="text-xs text-muted">{t("artworks.mediumMaterials")}</dt><dd className="mt-1 font-semibold">{artwork.medium}</dd></div>}
                                {artwork.artwork_type && <div><dt className="text-xs text-muted">{t('artworks.artworkType')}</dt><dd className="mt-1 font-semibold">{artworkTypeLabels[artwork.artwork_type] ?? artworkTypeLabels.painting_drawing}</dd></div>}
                                {artwork.dimensions && <div><dt className="text-xs text-muted">{t("artworks.dimensions")}</dt><dd className="mt-1 font-semibold">{artwork.dimensions}</dd></div>}
                                {artwork.year && <div><dt className="text-xs text-muted">{t("artworks.yearCreated")}</dt><dd className="mt-1 font-semibold">{artwork.year.toLocaleString(locale === "fa" ? "fa-IR" : "en-US")}</dd></div>}
                                {Object.entries(artwork.specifications ?? {}).filter(([, value]) => value !== null && value !== '').map(([key, value]) => <div key={key}><dt className="text-xs text-muted">{specificationFieldLabels[key] ?? key}</dt><dd className="mt-1 font-semibold">{typeof value === 'boolean' ? t(value ? 'artworks.wizard.yes' : 'artworks.wizard.no') : value}</dd></div>)}
                                <div><dt className="text-xs text-muted">{t("artworks.price")}</dt><dd className="mt-1 font-semibold">{formatArtworkPrice(artwork.price, locale)}</dd></div>
                            </dl>
                            <p className="mt-5 inline-flex items-center gap-2 text-sm text-muted"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-olive" />{t('artworks.status')}: {availabilityLabel(artwork.availability, t)}</p>
                            {user?.role === 'buyer' && <div className="mt-8 flex flex-wrap gap-3">
                                <Link to={'/dashboard/buyer/messages?artist=' + encodeURIComponent(artwork.artist.slug) + '&artwork=' + encodeURIComponent(artwork.slug)} className="inline-flex items-center bg-ink px-5 py-3 text-sm font-bold text-inverse hover:bg-terracotta">{t("artworks.messageTheArtistAboutThisArtwork")}</Link>
                            </div>}
                            {!user && <Link to="/login" state={{ from: { pathname: '/artworks/' + slug } }} className="mt-7 inline-block text-sm font-bold text-terracotta-strong underline">{t("artworks.signInToSendADirectMessage")}</Link>}
                            {user && user.role !== 'buyer' && <p className="mt-7 text-xs leading-6 text-muted">{t("artworks.directMessagesAreAvailableFromBuyerAccounts")}</p>}
                        </div>
                    </article>
                    </Container>
                    {typeof artwork.likes_count === 'number' && typeof artwork.comments_count === 'number' && (
                        <Container as="section" width="wide"><ArtworkEngagement artwork={artwork} slug={slug} /></Container>
                    )}
                    {artwork.related_artworks?.length > 0 && (
                        <Container as="section" width="wide" className="border-t border-border">
                            <div className="flex flex-wrap items-end justify-between gap-3">
                                <div><p className="text-xs font-bold text-terracotta-strong">{t("artworks.continueExploring")}</p><h2 className="mt-2 text-2xl font-black">{t("artworks.relatedArtworks")}</h2><p className="mt-2 text-sm text-muted">{t("artworks.moreFromThisCategoryOrArtist")}</p></div>
                                <Link to="/artworks" className="text-sm font-bold text-terracotta-strong underline">{t("artworks.viewAllArtworks")}</Link>
                            </div>
                            <MediaCollection className="mt-6" gridClassName="grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" masonryClassName="gap-5 lg:columns-4" listClassName="gap-4" label={t('artworks.relatedArtworks')}>{artwork.related_artworks.map((item) => <ArtworkCard key={item.id} artwork={item} />)}</MediaCollection>
                        </Container>
                    )}
                </>
            )}
        </div>
    );
}
