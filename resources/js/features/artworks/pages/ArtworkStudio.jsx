import { useEffect, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '../../../shared/api/httpClient';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../../shared/i18n';
import { Badge, Button, EmptyState, ErrorState, FormField, TextInput, TextareaField, FileInput, UploadFeedback, MediaImage, PageHeader, SectionHeader, SelectField, Container } from '../../../shared/ui';
import { ArtworkStudioListSkeleton } from '../components/skeletons';
import { MediaCollection } from '../../../shared/ui';

const emptyArtwork = {
    title: '', title_en: '', description: '', description_en: '', city: '', city_en: '',
    medium: '', medium_en: '', dimensions: '', dimensions_en: '', year: '', price: '',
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

function EnglishFieldToggle({ checked, onChange, label }) {
    return (
        <label className="mt-2 inline-flex min-h-8 cursor-pointer items-center gap-2 text-xs font-medium text-muted">
            <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="h-4 w-4 accent-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus" />
            <span>{label}</span>
        </label>
    );
}

export default function ArtworkStudio({ user, hasProfile, profileLoading = false, initialCreate = false }) {
    const { t, locale } = useLanguage();
    const queryClient = useQueryClient();
    const formRef = useRef(null);
    const savingArtworkRef = useRef(false);
    const [artworkPage, setArtworkPage] = useState(1);
    const [form, setForm] = useState(emptyArtwork);
    const [specificationsByType, setSpecificationsByType] = useState({});
    const [englishFields, setEnglishFields] = useState({});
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
    const toggleEnglishField = (key, checked) => {
        setEnglishFields((current) => ({ ...current, [key]: checked }));
        if (checked) return;
        if (key.startsWith('specifications.')) {
            const fieldKey = key.slice('specifications.'.length);
            updateSpecification(fieldKey + '_en', '');
        } else {
            setForm((current) => ({ ...current, [key + '_en']: '' }));
        }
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
        setEnglishFields({});
        setImageFiles([]);
        setExistingImages([]);
        setEditingId(null);
        setErrors({});
        setImageError('');
        setUploadProgress(0);
        setMessage('');
        setActivePreview(0);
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
            title: item.title ?? '', title_en: item.title_en ?? '',
            description: item.description ?? '', description_en: item.description_en ?? '',
            city: item.city ?? '', city_en: item.city_en ?? '',
            medium: item.medium ?? '', medium_en: item.medium_en ?? '',
            dimensions: item.dimensions ?? '', dimensions_en: item.dimensions_en ?? '',
            year: item.year ? String(item.year) : '', price: item.price ?? '',
            availability: item.availability ?? 'available',
            artwork_type: item.artwork_type ?? 'painting_drawing',
            specifications: item.specifications ?? {},
        });
        setEnglishFields(Object.keys(item.specifications ?? {}).filter((key) => key.endsWith('_en')).reduce((result, key) => ({ ...result, ['specifications.' + key.slice(0, -3)]: true }), {
            title: Boolean(item.title_en), description: Boolean(item.description_en), city: Boolean(item.city_en),
            medium: Boolean(item.medium_en), dimensions: Boolean(item.dimensions_en),
        }));
        setImageFiles([]);
        setExistingImages((item.images ?? (item.image_url ? [{ id: 'primary', url: item.image_url }] : [])).map((image) => image));
        setErrors({});
        setMessage('');
        setImageError('');
        setSuccessInfo(null);
        clearImageInput();
        document.getElementById('artwork-editor')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
        savingArtworkRef.current = true;
        setErrors({});
        setMessage('');
        setUploadProgress(0);
        const payload = new FormData();
        Object.entries(form).forEach(([key, value]) => {
            if (key === 'specifications') payload.append(key, JSON.stringify(value ?? {}));
            else if (value !== '' || ['title_en', 'description_en', 'city', 'city_en', 'medium_en', 'dimensions_en'].includes(key)) payload.append(key, value);
        });
        imageFiles.forEach((file) => payload.append('images[]', file));
        if (editingId) payload.append('_method', 'PATCH');
        try {
            const endpoint = editingId ? '/api/v1/artist/artworks/' + editingId : '/api/v1/artist/artworks';
            const { data } = await saveArtworkMutation.mutateAsync({ endpoint, payload });
            const submittedTitle = form.title;
            resetForm();
            setSuccessInfo({ title: submittedTitle, message: data.message ? t(data.message) : t('artworks.submittedForReview') });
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
            <EnglishFieldToggle checked={Boolean(englishFields[name])} onChange={(checked) => toggleEnglishField(name, checked)} label={t('artworks.addEnglishTranslation')} />
            {englishFields[name] && (
                <div className="mt-2 border-s-2 border-border ps-3">
                    {multiline
                        ? <TextareaField id={name + '_en'} name={name + '_en'} value={form[name + '_en'] ?? ''} onChange={updateForm} rows={rows} maxLength={maxLength} dir="ltr" className="min-h-20 px-2.5 py-1.5 text-start" placeholder={t('artworks.englishTranslationOptional')} />
                        : <TextInput id={name + '_en'} name={name + '_en'} value={form[name + '_en'] ?? ''} onChange={updateForm} maxLength={maxLength} dir="ltr" className="min-h-10 px-2.5 py-1.5 text-start" placeholder={t('artworks.englishTranslationOptional')} />}
                    {fieldError(name + '_en')}
                </div>
            )}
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

    return <div className="w-full">
        <PageHeader title={t('artworks.artworkManagement')} description={t('artworks.newAndEditedArtworksAreResubmittedForAdministrat')} />
        <Container as="section" width="wide" className="space-y-6">
            <section id="artwork-editor" className="border-y border-border py-6 sm:py-8">
                {successInfo ? (
                    <div className="mx-auto max-w-2xl py-10 text-center" role="status" aria-live="polite">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-surface text-success">
                            <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="m5 12 4 4L19 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </div>
                        <p className="mt-5 text-xs font-extrabold tracking-[.14em] text-success">{t('artworks.submissionComplete')}</p>
                        <h2 className="mt-3 text-2xl font-black">{t('artworks.artworkSubmittedSuccessfully')}</h2>
                        <p className="mt-3 text-sm leading-7 text-muted">{successInfo.message}</p>
                        {successInfo.title && <p className="mt-2 font-semibold">{successInfo.title}</p>}
                        <div className="mt-7 flex flex-wrap justify-center gap-3">
                            <Button onClick={startNewArtwork}>{t('artworks.registerNewArtwork')}</Button>
                            <Button variant="outline" onClick={() => document.getElementById('submitted-artworks')?.scrollIntoView({ behavior: 'smooth' })}>{t('artworks.viewMyArtworks')}</Button>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="mb-7 flex flex-wrap items-start justify-between gap-3">
                            <SectionHeader title={editingId ? t('artworks.editArtwork') : t('artworks.createArtwork')} description={t('artworks.requiredFieldsAreMarkedWith')} className="min-w-0 flex-1 border-0 pb-0" />
                            {editingId && <Button variant="outline" size="sm" onClick={resetForm}>{t('artworks.cancelEditing')}</Button>}
                        </div>
                        <form ref={formRef} onSubmit={saveArtwork} noValidate className="space-y-6">
                            <section aria-labelledby="artwork-type-heading" className="space-y-3">
                                <div><p className="text-xs font-bold tracking-[.12em] text-terracotta-strong">{t('artworks.stepOne')}</p><h3 id="artwork-type-heading" className="mt-1 text-lg font-black">{t('artworks.chooseArtworkType')}</h3><p className="mt-1 text-sm leading-6 text-muted">{t('artworks.typeControlsVisibleFields')}</p></div>
                                <FormField label="artworks.artworkType" required error={errors.artwork_type?.[0]} className="gap-1.5 max-w-xl">
                                    <SelectField translateOptions={false} name="artwork_type" value={form.artwork_type} onChange={updateForm} required className="min-h-10 px-2.5 py-1.5">
                                        <option value="">{t('artworks.chooseArtworkType')}</option>
                                        {artworkTypes.map((type) => <option key={type.value} value={type.value}>{artworkTypeLabels[type.value] ?? type.value}</option>)}
                                    </SelectField>
                                </FormField>
                                {selectedArtworkType && <div className="border-s-2 border-terracotta bg-surface-muted px-4 py-3 text-sm leading-6 text-muted">{typeLabel} — {t('artworks.typeSpecificFieldsHint')}</div>}
                            </section>

                            <div className="border-t border-border" />
                            <section aria-labelledby="artwork-story-heading" className="space-y-3">
                                <div><p className="text-xs font-bold tracking-[.12em] text-terracotta-strong">{t('artworks.stepTwo')}</p><h3 id="artwork-story-heading" className="mt-1 text-lg font-black">{t('artworks.artworkStory')}</h3><p className="mt-1 text-sm leading-6 text-muted">{t('artworks.describeTheWorkClearly')}</p></div>
                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                                    {bilingualField({ name: 'title', label: 'artworks.artworkTitle', required: true })}
                                    {bilingualField({ name: 'description', label: 'artworks.artworkDescription', multiline: true, rows: 3, maxLength: 3000, className: 'col-span-2 sm:col-span-3 xl:col-span-4' })}
                                </div>
                            </section>

                            <div className="border-t border-border" />
                            <section aria-labelledby="artwork-specs-heading" className="space-y-3">
                                <div><p className="text-xs font-bold tracking-[.12em] text-terracotta-strong">{t('artworks.stepThree')}</p><h3 id="artwork-specs-heading" className="mt-1 text-lg font-black">{t('artworks.artisticSpecifications')}</h3><p className="mt-1 text-sm leading-6 text-muted">{t('artworks.specificationsChangeWithArtworkType')}</p></div>
                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                                    {bilingualField({ name: 'medium', label: 'artworks.mediumMaterials', maxLength: 120 })}
                                    {bilingualField({ name: 'dimensions', label: 'artworks.dimensions', maxLength: 120 })}
                                    <FormField label="artworks.yearCreated" error={errors.year?.[0]} className="gap-1.5"><TextInput name="year" type="number" value={form.year} onChange={updateForm} min="1000" max={new Date().getFullYear() + 1} className="min-h-10 px-2.5 py-1.5" /></FormField>
                                    {selectedArtworkType?.fields?.map((field) => {
                                        const label = fieldLabels[field.key] ?? field.label ?? field.key;
                                        const key = field.key;
                                        const isText = field.type === 'text';
                                        return <FormField key={key} label={label} error={errors['specifications.' + key]?.[0]} className="gap-1.5">
                                            {field.type === 'boolean' ? (
                                                <SelectField translateOptions={false} value={String(form.specifications?.[key] ?? '')} onChange={(event) => updateSpecification(key, event.target.value === '' ? '' : event.target.value === 'true')} className="min-h-10 px-2.5 py-1.5">
                                                    <option value="">{t('artworks.statusNotSpecified')}</option><option value="true">{t('artworks.yes')}</option><option value="false">{t('artworks.no')}</option>
                                                </SelectField>
                                            ) : isText ? (
                                                <>
                                                    <TextInput value={form.specifications?.[key] ?? ''} onChange={(event) => updateSpecification(key, event.target.value)} maxLength={field.max ?? 240} className="min-h-10 px-2.5 py-1.5" />
                                                    {field.translatable && <EnglishFieldToggle checked={Boolean(englishFields['specifications.' + key])} onChange={(checked) => toggleEnglishField('specifications.' + key, checked)} label={t('artworks.addEnglishTranslation')} />}
                                                    {field.translatable && englishFields['specifications.' + key] && <><TextInput value={form.specifications?.[key + '_en'] ?? ''} onChange={(event) => updateSpecification(key + '_en', event.target.value)} maxLength={field.max ?? 240} dir="ltr" className="mt-2 min-h-10 px-2.5 py-1.5 text-start" placeholder={t('artworks.englishTranslationOptional')} />{fieldError('specifications.' + key + '_en')}</>}
                                                </>
                                            ) : <TextInput type="number" value={form.specifications?.[key] ?? ''} onChange={(event) => updateSpecification(key, event.target.value)} min="0" step={field.type === 'integer' ? '1' : '0.01'} className="min-h-10 px-2.5 py-1.5" />}
                                        </FormField>;
                                    })}
                                </div>
                            </section>

                            <div className="border-t border-border" />
                            <section aria-labelledby="artwork-context-heading" className="space-y-3">
                                <div><p className="text-xs font-bold tracking-[.12em] text-terracotta-strong">{t('artworks.stepFour')}</p><h3 id="artwork-context-heading" className="mt-1 text-lg font-black">{t('artworks.contextAndAvailability')}</h3></div>
                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                                    {bilingualField({ name: 'city', label: 'artworks.artworkCity', maxLength: 120 })}
                                    <FormField label="artworks.priceIrr" error={errors.price?.[0]} className="gap-1.5"><TextInput name="price" type="number" value={form.price} onChange={updateForm} min="0" step="1" className="min-h-10 px-2.5 py-1.5" /></FormField>
                                    <FormField label="artworks.availability" required error={errors.availability?.[0]} className="gap-1.5"><SelectField translateOptions={false} name="availability" value={form.availability} onChange={updateForm} className="min-h-10 px-2.5 py-1.5"><option value="available">{t('artworks.available')}</option><option value="sold">{t('artworks.sold')}</option><option value="not_for_sale">{t('artworks.notForSale')}</option></SelectField></FormField>
                                </div>
                            </section>

                            <div className="border-t border-border" />
                            <section aria-labelledby="artwork-images-heading" className="space-y-3">
                                <div><p className="text-xs font-bold tracking-[.12em] text-terracotta-strong">{t('artworks.stepFive')}</p><h3 id="artwork-images-heading" className="mt-1 text-lg font-black">{t('artworks.artworkGallery')}</h3><p className="mt-1 text-sm leading-6 text-muted">{t('artworks.uploadUpToFiveImages')}</p></div>
                                <div className="space-y-3">
                                    <label htmlFor="artwork-images" className="block text-sm font-semibold text-ink">{t('artworks.artworkImages')} {!editingId && '*'}</label>
                                    <FileInput id="artwork-images" aria-invalid={Boolean(errors.images || errors.image)} multiple disabled={existingImages.length + imageFiles.length >= 5} accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" required={!editingId && imageFiles.length === 0} onChange={chooseImages} aria-describedby="artwork-images-help" className="bg-canvas px-3 py-3 file:ms-3" />
                                    <p id="artwork-images-help" className="text-xs leading-6 text-muted">{t('artworks.imageGalleryUploadHelp')}</p>
                                    {fieldError('images')}{fieldError('image')}{imageError && <p role="alert" className="text-xs text-danger">{imageError}</p>}
                                    {previewItems.length > 0 && (
                                        <div className="space-y-3">
                                            <div className="relative overflow-hidden border border-border bg-surface-muted">
                                                <div className="overflow-hidden" aria-label={t('artworks.imagePreviewGallery')}>
                                                    <MediaImage src={previewItems[Math.min(activePreview, previewItems.length - 1)]?.src} alt={previewItems[Math.min(activePreview, previewItems.length - 1)]?.name || t('artworks.selectedImagePreview')} className="aspect-[3/4] w-full" imageClassName="object-contain" loading="eager" />
                                                </div>
                                                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                                                    <Button size="sm" variant="outline" disabled={activePreview <= 0} onClick={() => setActivePreview((value) => Math.max(0, value - 1))}>{t('artworks.previousImage')}</Button>
                                                    <span className="bg-paper/90 px-3 py-2 text-xs font-bold">{activePreview + 1} / {previewItems.length}</span>
                                                    <Button size="sm" variant="outline" disabled={activePreview >= previewItems.length - 1} onClick={() => setActivePreview((value) => Math.min(previewItems.length - 1, value + 1))}>{t('artworks.nextImage')}</Button>
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-5 gap-2">
                                                {previewItems.map((item, index) => <div key={item.src} className="relative">
                                                    <button type="button" onClick={() => setActivePreview(index)} aria-label={t('artworks.showImageNumber', { number: index + 1 })} aria-pressed={activePreview === index} className={`block w-full overflow-hidden border-2 ${activePreview === index ? 'border-terracotta' : 'border-border'}`}>
                                                        <MediaImage src={item.src} alt="" className="aspect-[3/4] w-full" imageClassName="object-contain" />
                                                    </button>
                                                    {!item.existing && <button type="button" onClick={() => removeImage(index)} aria-label={t('artworks.removeImageNumber', { number: index + 1 })} className="absolute -end-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-ink text-xs text-inverse">×</button>}
                                                </div>)}
                                            </div>
                                        </div>
                                    )}
                                    <UploadFeedback fileName={imageFiles.map((file) => file.name).join(', ')} status={busy ? 'uploading' : uploadProgress === 100 ? 'success' : 'idle'} progress={uploadProgress} />
                                </div>
                            </section>
                            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                                {message && <p role="alert" className="text-sm text-danger">{message}</p>}
                                <Button type="submit" disabled={busy || Boolean(imageError)} loading={busy}>{editingId ? t('artworks.saveAndResubmitForReview') : t('artworks.submitArtworkForReview')}</Button>
                            </div>
                        </form>
                    </>
                )}
            </section>

            <section id="submitted-artworks" className="scroll-mt-24 space-y-4">
                <SectionHeader title={t('artworks.yourSubmittedArtworks')} actions={<Button variant="outline" size="sm" onClick={() => artworksQuery.refetch()} disabled={loading}>{t('artworks.refresh')}</Button>} />
                {loadError && <ErrorState title={t('artworks.couldNotLoadArtworks')} description={loadError} onRetry={() => { artworksQuery.refetch(); artworkTypesQuery.refetch(); }} />}
                {loading ? <ArtworkStudioListSkeleton count={3} /> : artworks.length === 0 ? <EmptyState title={t('artworks.youHaveNotSubmittedAnyArtworksYet')} description={t('artworks.useTheFormAboveToSubmitYourFirstArtworkForRev')} /> :
                    <MediaCollection gridClassName="grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3" masonryClassName="gap-6 xl:columns-3" listClassName="gap-4" label="public.yourSubmittedArtworks">{artworks.map((item) => <article key={item.id} className="min-w-0 border-b border-border pb-6">
                        <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden border border-border bg-[linear-gradient(145deg,var(--color-surface-muted),var(--color-paper))] p-0"><MediaImage src={item.image_url} alt={locale === 'en' ? (item.title_en || item.title) : item.title} className="h-full w-full" imageClassName="object-contain" loading="lazy" decoding="async" /></div>
                        <div className="space-y-3 pt-4"><div className="flex flex-wrap items-start justify-between gap-2"><h3 className="font-bold">{locale === 'en' ? (item.title_en || item.title) : item.title}</h3><Badge variant={item.status === 'approved' ? 'success' : item.status === 'rejected' ? 'danger' : item.status === 'changes_requested' ? 'warning' : 'neutral'}>{statusLabels[item.status] ?? item.status}</Badge></div>
                            <p className="text-xs text-muted">{artworkTypeLabels[item.artwork_type] ?? t('artworks.artworkType')}</p>
                            {(item.city || item.city_en) && <p className="text-xs text-muted">{locale === 'en' ? (item.city_en || item.city) : item.city}</p>}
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
            </section>
        </Container>
    </div>;
}
