import { useEffect, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '../../../shared/api/httpClient';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../../shared/i18n';
import { Badge, Button, EmptyState, ErrorState, FormField, TextInput, TextareaField, FileInput, UploadFeedback, MediaImage, PageHeader, SectionHeader, SelectField, Container, Dialog, DialogContent, DialogTitle, DialogDescription } from '../../../shared/ui';
import { ArtworkStudioListSkeleton } from '../components/skeletons';
import { MediaCollection } from '../../../shared/ui';

const emptyArtwork = {
    title: '', description: '', city: '', medium: '', dimensions: '', year: '', price: '',
    availability: 'available', artwork_type: 'painting_drawing', specifications: {},
};
const fieldLabels = {
    technique: 'artworks.specificationFields.technique', support: 'artworks.specificationFields.support',
    materials: 'artworks.specificationFields.materials', width_cm: 'artworks.specificationFields.widthCm',
    height_cm: 'artworks.specificationFields.heightCm', depth_cm: 'artworks.specificationFields.depthCm',
    weight_kg: 'artworks.specificationFields.weightKg', framed: 'artworks.specificationFields.framed',
    process: 'artworks.specificationFields.process', print_size: 'artworks.specificationFields.printSize',
    edition_size: 'artworks.specificationFields.editionSize', edition_number: 'artworks.specificationFields.editionNumber',
    software: 'artworks.specificationFields.software', file_format: 'artworks.specificationFields.fileFormat',
    width_px: 'artworks.specificationFields.widthPx', height_px: 'artworks.specificationFields.heightPx',
    fibers: 'artworks.specificationFields.fibers', site_requirements: 'artworks.specificationFields.siteRequirements',
    style: 'artworks.specificationFields.style', subject: 'artworks.specificationFields.subject',
    palette: 'artworks.specificationFields.palette', condition: 'artworks.specificationFields.condition',
    signature: 'artworks.specificationFields.signature', provenance: 'artworks.specificationFields.provenance',
    base_material: 'artworks.specificationFields.baseMaterial', finish: 'artworks.specificationFields.finish',
    mounting: 'artworks.specificationFields.mounting', camera: 'artworks.specificationFields.camera',
    lens: 'artworks.specificationFields.lens', capture_date: 'artworks.specificationFields.captureDate',
    paper: 'artworks.specificationFields.paper', aspect_ratio: 'artworks.specificationFields.aspectRatio',
    color_profile: 'artworks.specificationFields.colorProfile', resolution_dpi: 'artworks.specificationFields.resolutionDpi',
    animation: 'artworks.specificationFields.animation', interactivity: 'artworks.specificationFields.interactivity',
    source_assets: 'artworks.specificationFields.sourceAssets', weave: 'artworks.specificationFields.weave',
    dye_process: 'artworks.specificationFields.dyeProcess', care: 'artworks.specificationFields.care',
    backing: 'artworks.specificationFields.backing', hanging: 'artworks.specificationFields.hanging',
    components: 'artworks.specificationFields.components', power: 'artworks.specificationFields.power',
    setup_time: 'artworks.specificationFields.setupTime', duration: 'artworks.specificationFields.duration',
    audience_interaction: 'artworks.specificationFields.audienceInteraction', sound: 'artworks.specificationFields.sound',
    lighting: 'artworks.specificationFields.lighting', transport: 'artworks.specificationFields.transport',
    script_style: 'artworks.specificationFields.scriptStyle', script_language: 'artworks.specificationFields.scriptLanguage',
    calligraphy_tool: 'artworks.specificationFields.calligraphyTool', ink_type: 'artworks.specificationFields.inkType',
    composition: 'artworks.specificationFields.composition', line_count: 'artworks.specificationFields.lineCount',
    seal_signature: 'artworks.specificationFields.sealSignature', discipline: 'artworks.specificationFields.discipline',
    interaction: 'artworks.specificationFields.interaction', installation_requirements: 'artworks.specificationFields.installationRequirements',
};

export default function ArtworkStudio({ user, hasProfile, profileLoading = false, initialCreate = false }) {
    const { t, locale } = useLanguage();
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const formRef = useRef(null);
    const savingArtworkRef = useRef(false);
    const [artworkPage, setArtworkPage] = useState(1);
    const [form, setForm] = useState(emptyArtwork);
    const [specificationsByType, setSpecificationsByType] = useState({});
    const [imageFiles, setImageFiles] = useState([]);
    const [existingImages, setExistingImages] = useState([]);
    const [imagePreviews, setImagePreviews] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [imageError, setImageError] = useState('');
    const [successInfo, setSuccessInfo] = useState(null);
    const [activePreview, setActivePreview] = useState(0);
    const [editDialogOpen, setEditDialogOpen] = useState(false);

    const artworkTypesQuery = useQuery({
        queryKey: ['artwork-types'],
        queryFn: async ({ signal }) => {
            const { data } = await axios.get('/api/v1/artwork-types', { signal });
            return data.data ?? [];
        },
        enabled: user?.role === 'artist' && Boolean(hasProfile),
        staleTime: 5 * 60 * 1000,
    });
    const artworksQuery = useQuery({
        queryKey: ['artist', 'artworks', user?.id, artworkPage],
        queryFn: async ({ signal }) => {
            const { data } = await axios.get('/api/v1/artist/artworks', { params: { page: artworkPage }, signal });
            return data;
        },
        enabled: user?.role === 'artist' && Boolean(hasProfile) && Boolean(user?.id),
    });
    const artworkTypes = artworkTypesQuery.data ?? [];
    const selectedArtworkType = artworkTypes.find((type) => type.value === form.artwork_type) ?? artworkTypes[0];
    const artworks = artworksQuery.data?.data ?? [];
    const hasMoreArtworks = Boolean(artworksQuery.data?.next_page_url);
    const loading = artworksQuery.isPending;
    const loadError = artworksQuery.isError
        ? (artworksQuery.error.response?.status === 403 ? t('artworks.thisAccountCannotManageArtworks') : t('artworks.couldNotLoadArtworksTryAgain'))
        : artworkTypesQuery.isError ? t('artworks.couldNotLoadArtworkTypes') : '';

    const artworkTypeLabels = {
        painting_drawing: t('artworks.types.paintingDrawing'), sculpture_3d: t('artworks.types.sculpture3d'),
        photography: t('artworks.types.photography'), digital_art: t('artworks.types.digitalArt'),
        textile_fiber: t('artworks.types.textileFiber'), installation_mixed_media: t('artworks.types.installationMixedMedia'), calligraphy: t('artworks.types.calligraphy'), other: t('artworks.types.other'),
    };
    const statusLabels = {
        pending_review: t('admin.status.pendingReview'), approved: t('admin.status.approved'),
        rejected: t('admin.status.rejected'), changes_requested: t('admin.status.changesRequested'),
    };
    const statusGuidance = {
        pending_review: t('artworks.statusGuidance.pendingReview'), approved: t('artworks.statusGuidance.approved'),
        rejected: t('artworks.statusGuidance.rejected'), changes_requested: t('artworks.statusGuidance.changesRequested'),
    };

    const saveArtworkMutation = useMutation({
        mutationKey: ['artist', 'artworks', 'save', user?.id],
        mutationFn: ({ endpoint, payload }) => axios.post(endpoint, payload, {
            onUploadProgress: (event) => { if (event.total) setUploadProgress(Math.round((event.loaded * 100) / event.total)); },
        }),
    });
    const busy = saveArtworkMutation.isPending;

    useEffect(() => {
        const urls = imageFiles.map((file) => window.URL.createObjectURL(file));
        setImagePreviews(urls);
        return () => urls.forEach((url) => window.URL.revokeObjectURL(url));
    }, [imageFiles]);

    useEffect(() => {
        if (initialCreate && hasProfile) document.getElementById('artwork-editor')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, [initialCreate, hasProfile]);

    const updateForm = (event) => {
        const { name, value } = event.target;
        setErrors((current) => ({ ...current, [name]: undefined }));
        if (name === 'artwork_type') {
            setSpecificationsByType((current) => ({ ...current, [form.artwork_type]: form.specifications }));
            setForm((current) => ({ ...current, artwork_type: value, specifications: specificationsByType[value] ?? {} }));
            return;
        }
        setForm((current) => ({ ...current, [name]: value }));
    };
    const updateSpecification = (key, value) => {
        const specifications = { ...form.specifications, [key]: value };
        setForm((current) => ({ ...current, specifications }));
        setSpecificationsByType((current) => ({ ...current, [form.artwork_type]: specifications }));
    };

    const validateImage = async (file) => {
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) throw new Error(t('artworks.onlyJpgPngOrWebpFilesAreAccepted'));
        if (file.size > 5 * 1024 * 1024) throw new Error(t('artworks.imageSizeMustNotExceed5Mb'));
        const dimensions = await new Promise((resolve, reject) => {
            const url = window.URL.createObjectURL(file);
            const preview = new window.Image();
            preview.onload = () => { window.URL.revokeObjectURL(url); resolve({ width: preview.naturalWidth, height: preview.naturalHeight }); };
            preview.onerror = () => { window.URL.revokeObjectURL(url); reject(new Error(t('artworks.couldNotReadTheImageChooseAnotherValidJpgPngO'))); };
            preview.src = url;
        });
        if (dimensions.width > 6000 || dimensions.height > 6000) throw new Error(t('artworks.imageDimensionsMustNotExceed60006000PixelsChoos'));
    };
    const chooseImages = async (event) => {
        const selected = Array.from(event.currentTarget.files ?? []);
        setImageError('');
        setErrors((current) => ({ ...current, images: undefined, image: undefined }));
        if (selected.length + imageFiles.length + existingImages.length > 5) {
            setImageError(t('artworks.maximumFiveImages'));
            event.currentTarget.value = '';
            return;
        }
        try {
            for (const file of selected) await validateImage(file);
            setImageFiles((current) => [...current, ...selected]);
            setActivePreview(0);
        } catch (error) {
            setImageError(error.message);
            event.currentTarget.value = '';
        }
    };
    const removeImage = (index) => {
        if (index < existingImages.length) return;
        const fileIndex = index - existingImages.length;
        setImageFiles((current) => current.filter((_, currentIndex) => currentIndex !== fileIndex));
        setActivePreview((current) => Math.max(0, Math.min(current, previewItems.length - 2)));
        const input = document.getElementById('artwork-images');
        if (input) input.value = '';
    };
    const clearImageInput = () => {
        const input = document.getElementById('artwork-images');
        if (input) input.value = '';
    };
    const resetForm = () => {
        setForm(emptyArtwork);
        setSpecificationsByType({});
        setImageFiles([]);
        setExistingImages([]);
        setEditingId(null);
        setErrors({});
        setImageError('');
        setUploadProgress(0);
        setMessage('');
        setActivePreview(0);
        setEditDialogOpen(false);
        clearImageInput();
    };
    const startNewArtwork = () => {
        setSuccessInfo(null);
        resetForm();
        document.getElementById('artwork-editor')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const editArtwork = (item) => {
        setEditingId(item.id);
        setSpecificationsByType({ [item.artwork_type ?? 'painting_drawing']: item.specifications ?? {} });
        setForm({
            ...emptyArtwork,
            title: item.title ?? '', description: item.description ?? '', city: item.city ?? '',
            medium: item.medium ?? '', dimensions: item.dimensions ?? '',
            year: item.year ? String(item.year) : '', price: item.price ?? '',
            availability: item.availability ?? 'available',
            artwork_type: item.artwork_type ?? 'painting_drawing',
            specifications: item.specifications ?? {},
        });
        setImageFiles([]);
        setExistingImages((item.images ?? (item.image_url ? [{ id: 'primary', url: item.image_url }] : [])).map((image) => image));
        setErrors({});
        setMessage('');
        setImageError('');
        setSuccessInfo(null);
        clearImageInput();
        setEditDialogOpen(true);
    };

    const saveArtwork = async (event) => {
        event.preventDefault();
        if (savingArtworkRef.current) return;
        const clientErrors = {};
        if (!form.artwork_type) clientErrors.artwork_type = ['artworks.fieldRequired'];
        if (!form.title.trim()) clientErrors.title = ['artworks.fieldRequired'];
        if (!form.availability) clientErrors.availability = ['artworks.fieldRequired'];
        if (!editingId && imageFiles.length === 0) clientErrors.images = ['artworks.imageRequired'];
        if (Object.keys(clientErrors).length > 0) {
            setErrors(clientErrors);
            setMessage(t('artworks.pleaseCorrectTheHighlightedErrors'));
            requestAnimationFrame(() => {
                const firstInvalid = formRef.current?.querySelector('[aria-invalid="true"]');
                firstInvalid?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstInvalid?.focus?.({ preventScroll: true });
            });
            return;
        }
        const wasEditing = Boolean(editingId);
        savingArtworkRef.current = true;
        setErrors({});
        setMessage('');
        setUploadProgress(0);
        const payload = new FormData();
        Object.entries(form).forEach(([key, value]) => {
            if (key === 'specifications') payload.append(key, JSON.stringify(value ?? {}));
            else if (value !== '') payload.append(key, value);
        });
        imageFiles.forEach((file) => payload.append('images[]', file));
        if (editingId) payload.append('_method', 'PATCH');
        try {
            const endpoint = editingId ? '/api/v1/artist/artworks/' + editingId : '/api/v1/artist/artworks';
            const { data } = await saveArtworkMutation.mutateAsync({ endpoint, payload });
            const submittedTitle = form.title;
            resetForm();
            if (wasEditing) {
                setSuccessInfo(null);
                setMessage(data.message ? t(data.message) : t('artworks.submittedForReview'));
            } else {
                setSuccessInfo({ title: submittedTitle, message: data.message ? t(data.message) : t('artworks.submittedForReview') });
            }
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: ['artist', 'artworks', user?.id] }),
                queryClient.invalidateQueries({ queryKey: ['artist-workspace', 'artworks', user?.id] }),
                queryClient.invalidateQueries({ queryKey: ['home', 'artworks'] }),
                queryClient.invalidateQueries({ queryKey: ['artworks'] }),
            ]);
            setArtworkPage(1);
        } catch (error) {
            if (error.response?.status === 422) {
                const validationErrors = error.response.data.errors ?? {};
                setErrors(validationErrors);
                setMessage(t('artworks.pleaseCorrectTheHighlightedErrors'));
            } else if (error.response?.status === 403) setMessage(t('artworks.theServerDidNotAuthorizeThisAction'));
            else setMessage(t('artworks.couldNotSaveTheArtworkYourFormDataHasBeenPres'));
        } finally {
            savingArtworkRef.current = false;
        }
    };
    const fieldError = (name) => errors[name]?.map((item) => <span key={item} className="mt-1 block text-xs font-normal text-danger">{t(item)}</span>);
    const bilingualField = ({ name, label, multiline = false, maxLength = 160, rows = 4, required = false, placeholder = '', className = '' }) => (
        <FormField id={name} label={label} required={required} error={errors[name]?.[0]} className={`gap-1.5 ${className}`}>
            {multiline
                ? <TextareaField id={name} name={name} aria-invalid={Boolean(errors[name]?.length)} value={form[name] ?? ''} onChange={updateForm} rows={rows} maxLength={maxLength} placeholder={placeholder} className="min-h-20 px-2.5 py-1.5" />
                : <TextInput id={name} name={name} aria-invalid={Boolean(errors[name]?.length)} value={form[name] ?? ''} onChange={updateForm} maxLength={maxLength} placeholder={placeholder} className="min-h-10 px-2.5 py-1.5" />}
        </FormField>
    );

    if (user?.role !== 'artist') return null;
    if (profileLoading) return <ArtworkStudioListSkeleton count={3} />;
    if (!hasProfile) return <EmptyState title={t('artworks.completeYourArtistProfileFirst')} description={t('artworks.saveYourProfileDisplayNameBeforeSubmittingAndMa')} action={<Link to="/dashboard/artist/profile" className="text-sm font-bold text-terracotta-strong underline">{t('artworks.completeProfile')}</Link>} />;

    const typeLabel = artworkTypeLabels[form.artwork_type] ?? '';
    const previewItems = [
        ...existingImages.map((image) => ({ src: image.url, name: '', existing: true })),
        ...imagePreviews.map((src, index) => ({ src, name: imageFiles[index]?.name ?? '', existing: false })),
    ];

    const editorPanel = (
            {initialCreate && editorPanel}

            {!initialCreate && <section id="submitted-artworks" className="scroll-mt-24 space-y-4">
                <SectionHeader title={t('artworks.yourSubmittedArtworks')} actions={<Button variant="outline" size="sm" onClick={() => artworksQuery.refetch()} disabled={loading}>{t('artworks.refresh')}</Button>} />
                {loadError && <ErrorState title={t('artworks.couldNotLoadArtworks')} description={loadError} onRetry={() => { artworksQuery.refetch(); artworkTypesQuery.refetch(); }} />}
                {loading ? <ArtworkStudioListSkeleton count={3} /> : artworks.length === 0 ? <EmptyState title={t('artworks.youHaveNotSubmittedAnyArtworksYet')} description={t('artworks.useTheFormAboveToSubmitYourFirstArtworkForRev')} /> :
                    <MediaCollection gridClassName="grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3" masonryClassName="gap-6 xl:columns-3" listClassName="gap-4" label="public.yourSubmittedArtworks">{artworks.map((item) => <article key={item.id} className="min-w-0 border-b border-border pb-6">
                        <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden border border-border bg-[linear-gradient(145deg,var(--color-surface-muted),var(--color-paper))] p-0"><MediaImage src={item.image_url} alt={item.title} className="h-full w-full" imageClassName="object-contain" loading="lazy" decoding="async" /></div>
                        <div className="space-y-3 pt-4"><div className="flex flex-wrap items-start justify-between gap-2"><h3 className="font-bold">{item.title}</h3><Badge variant={item.status === 'approved' ? 'success' : item.status === 'rejected' ? 'danger' : item.status === 'changes_requested' ? 'warning' : 'neutral'}>{statusLabels[item.status] ?? item.status}</Badge></div>
                            <p className="text-xs text-muted">{artworkTypeLabels[item.artwork_type] ?? t('artworks.artworkType')}</p>
                            {item.city && <p className="text-xs text-muted">{item.city}</p>}
                            <p className="text-xs leading-6 text-muted">{statusGuidance[item.status] ?? t('artworks.statusGuidance.default')}</p>
                            {item.rejection_note && <div className="border-s-2 border-danger bg-surface-muted p-3 text-xs leading-6 text-danger"><p className="mb-1 font-bold">{t('artworks.administratorFeedback')}</p>{item.rejection_note}</div>}
                            <Button variant="outline" size="sm" onClick={() => editArtwork(item)}>{t('public.editArtwork')}</Button>
                        </div>
                    </article>)}</MediaCollection>}
                {artworks.length > 0 && !loading && <nav aria-label={t('artworks.submittedArtworkPages')} className="flex items-center justify-center gap-3 border-t border-border pt-6">
                    <Button variant="outline" size="sm" disabled={loading || artworkPage <= 1} onClick={() => setArtworkPage((current) => Math.max(1, current - 1))}>{t('artworks.previous')}</Button>
                    <span className="text-xs text-muted">{t('artworks.page')} {(artworksQuery.data?.current_page ?? artworkPage).toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')}</span>
                    <Button variant="outline" size="sm" disabled={loading || !hasMoreArtworks} onClick={() => setArtworkPage((current) => current + 1)}>{t('artworks.next')}</Button>
                </nav>}
            </section>}
            {!initialCreate && <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
                <DialogContent className="w-[min(96vw,72rem)] max-w-5xl max-h-[92dvh] overflow-y-auto p-4 sm:p-6">
                    <div className="mb-4 flex items-start justify-between gap-4 border-b border-border pb-4">
                        <div><DialogTitle>{t("artworks.editArtwork")}</DialogTitle><DialogDescription>{t("artworks.requiredFieldsAreMarkedWith")}</DialogDescription></div>
                        <Button size="sm" variant="outline" onClick={resetForm}>{t("artworks.cancelEditing")}</Button>
                    </div>
                    {editorPanel}
                </DialogContent>
            </Dialog>}
        </Container>
    </div>;
}
