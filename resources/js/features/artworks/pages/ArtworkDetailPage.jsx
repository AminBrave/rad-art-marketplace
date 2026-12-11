import { useEffect, useState } from 'react';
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
    const { locale, t } = useLanguage();
    const images = artwork.images?.length ? artwork.images : [{ id: 'primary', url: artwork.image_url }];
    const [activeIndex, setActiveIndex] = useState(0);
    const activeImage = images[Math.min(activeIndex, images.length - 1)];
    const title = localizedValue(artwork, 'title', locale);
    return (
        <div className="space-y-3">
            <div className="relative flex aspect-artwork items-center justify-center overflow-hidden border border-ink bg-[linear-gradient(145deg,var(--color-surface-muted),var(--color-paper))] p-3 sm:p-6 lg:p-8">
                <span aria-hidden="true" className="absolute inset-3 border border-ink/15 sm:inset-5" />
                <MediaImage src={activeImage?.url} alt={title} variant="detail" className="h-full max-h-[78vh] w-full" imageClassName="object-contain" loading="eager" fetchPriority="high" decoding="async" />
                {images.length > 1 && <>
                    <button type="button" onClick={() => setActiveIndex((value) => (value - 1 + images.length) % images.length)} aria-label={t('artworks.previousImage')} className="absolute start-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-border bg-paper/90 text-ink shadow-sm">‹</button>
                    <button type="button" onClick={() => setActiveIndex((value) => (value + 1) % images.length)} aria-label={t('artworks.nextImage')} className="absolute end-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-border bg-paper/90 text-ink shadow-sm">›</button>
                    <span className="absolute bottom-3 end-3 bg-paper/90 px-3 py-1 text-xs font-bold">{activeIndex + 1} / {images.length}</span>
                </>}
            </div>
            {images.length > 1 && <div className="grid grid-cols-5 gap-2" aria-label={t('artworks.imagePreviewGallery')}>
                {images.map((image, index) => <button key={image.id ?? image.url} type="button" onClick={() => setActiveIndex(index)} aria-label={t('artworks.showImageNumber', { number: index + 1 })} aria-pressed={activeIndex === index} className={'overflow-hidden border-2 ' + (activeIndex === index ? 'border-terracotta' : 'border-border')}>
                    <MediaImage src={image.url} alt="" className="aspect-square w-full" imageClassName="object-cover" />
                </button>)}
            </div>}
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
        textile_fiber: t('artworks.types.textileFiber'), installation_mixed_media: t('artworks.types.installationMixedMedia'), calligraphy: t('artworks.types.calligraphy'), other: t('artworks.types.other'), calligraphy: t('artworks.types.calligraphy'), other: t('artworks.types.other'),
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
        style: t('artworks.specificationFields.style'), subject: t('artworks.specificationFields.subject'),
        palette: t('artworks.specificationFields.palette'), condition: t('artworks.specificationFields.condition'),
        signature: t('artworks.specificationFields.signature'), provenance: t('artworks.specificationFields.provenance'),
        base_material: t('artworks.specificationFields.baseMaterial'), finish: t('artworks.specificationFields.finish'),
        mounting: t('artworks.specificationFields.mounting'), camera: t('artworks.specificationFields.camera'),
        lens: t('artworks.specificationFields.lens'), capture_date: t('artworks.specificationFields.captureDate'),
        paper: t('artworks.specificationFields.paper'), aspect_ratio: t('artworks.specificationFields.aspectRatio'),
        color_profile: t('artworks.specificationFields.colorProfile'), resolution_dpi: t('artworks.specificationFields.resolutionDpi'),
        animation: t('artworks.specificationFields.animation'), interactivity: t('artworks.specificationFields.interactivity'),
        source_assets: t('artworks.specificationFields.sourceAssets'), weave: t('artworks.specificationFields.weave'),
        dye_process: t('artworks.specificationFields.dyeProcess'), care: t('artworks.specificationFields.care'),
        backing: t('artworks.specificationFields.backing'), hanging: t('artworks.specificationFields.hanging'),
        components: t('artworks.specificationFields.components'), power: t('artworks.specificationFields.power'),
        setup_time: t('artworks.specificationFields.setupTime'), duration: t('artworks.specificationFields.duration'),
        audience_interaction: t('artworks.specificationFields.audienceInteraction'), sound: t('artworks.specificationFields.sound'),
        lighting: t('artworks.specificationFields.lighting'), transport: t('artworks.specificationFields.transport'),
        script_style: t('artworks.specificationFields.scriptStyle'), script_language: t('artworks.specificationFields.scriptLanguage'),
        calligraphy_tool: t('artworks.specificationFields.calligraphyTool'), ink_type: t('artworks.specificationFields.inkType'),
        composition: t('artworks.specificationFields.composition'), line_count: t('artworks.specificationFields.lineCount'),
        seal_signature: t('artworks.specificationFields.sealSignature'), discipline: t('artworks.specificationFields.discipline'),
        interaction: t('artworks.specificationFields.interaction'), installation_requirements: t('artworks.specificationFields.installationRequirements'),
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
                            <p className="text-[11px] font-extrabold tracking-[.14em] text-terracotta-strong">{t('artworks.artworkDetails')} <span className="mx-1 text-subtle">/</span> {artworkTypeLabels[artwork.artwork_type] ?? t('artworks.artworkType')}</p>
                            <h1 className="mt-3 text-3xl font-black leading-relaxed tracking-tight sm:text-4xl">{localizedValue(artwork, 'title', locale)}</h1>
                            <Link to={'/artists/' + artwork.artist.slug} className="mt-3 inline-block text-sm font-semibold text-terracotta-strong underline">{localizedValue(artwork.artist, 'display_name', locale)}</Link>
                            {localizedValue(artwork, 'description', locale) && <p className="mt-7 whitespace-pre-line text-sm leading-9 text-muted">{localizedValue(artwork, 'description', locale)}</p>}
                            <dl className="mt-8 grid grid-cols-2 gap-x-5 gap-y-6 border-y border-border py-7 text-sm">
                                {localizedValue(artwork, 'city', locale) && <div><dt className="text-xs text-muted">{t("artworks.artworkCity")}</dt><dd className="mt-1 font-semibold">{localizedValue(artwork, 'city', locale)}</dd></div>}
                                {(artwork.medium || artwork.medium_en) && <div><dt className="text-xs text-muted">{t('artworks.mediumMaterials')}</dt><dd className="mt-1 font-semibold">{locale === 'en' ? (artwork.medium_en || artwork.medium) : artwork.medium}</dd></div>}
                                {artwork.artwork_type && <div><dt className="text-xs text-muted">{t('artworks.artworkType')}</dt><dd className="mt-1 font-semibold">{artworkTypeLabels[artwork.artwork_type] ?? artworkTypeLabels.painting_drawing}</dd></div>}
                                {(artwork.dimensions || artwork.dimensions_en) && <div><dt className="text-xs text-muted">{t('artworks.dimensions')}</dt><dd className="mt-1 font-semibold">{locale === 'en' ? (artwork.dimensions_en || artwork.dimensions) : artwork.dimensions}</dd></div>}
                                {artwork.year && <div><dt className="text-xs text-muted">{t("artworks.yearCreated")}</dt><dd className="mt-1 font-semibold">{artwork.year.toLocaleString(locale === "fa" ? "fa-IR" : "en-US")}</dd></div>}
                                {Object.entries(artwork.specifications ?? {}).filter(([key, value]) => !key.endsWith('_en') && value !== null && value !== '').map(([key, value]) => {
                                    const localized = locale === 'en' ? (artwork.specifications?.[key + '_en'] || value) : value;
                                    return <div key={key}><dt className="text-xs text-muted">{specificationFieldLabels[key] ?? key}</dt><dd className="mt-1 font-semibold">{typeof localized === 'boolean' ? t(localized ? 'artworks.yes' : 'artworks.no') : localized}</dd></div>;
                                })}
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
