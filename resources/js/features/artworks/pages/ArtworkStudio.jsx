import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../../shared/i18n';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '../../../shared/api/httpClient';
import { Link, useLocation } from 'react-router-dom';
import { Badge, Button, EmptyState, ErrorState, FormField, TextInput, TextareaField, FileInput, UploadFeedback, MediaImage, PageHeader, SectionHeader, SelectField, Container } from '../../../shared/ui';
import { ArtworkStudioListSkeleton } from '../components/skeletons';
import { MediaCollection } from '../../../shared/ui';

const emptyArtwork = { title: '', title_en: '', description: '', description_en: '', city: '', city_en: '', category_id: '', medium: '', dimensions: '', year: '', price: '', availability: 'available', artwork_type: 'painting_drawing', specifications: {} };
export default function ArtworkStudio({ user, hasProfile, profileLoading = false, initialCreate = false }) {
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
    const statusLabels = {
        pending_review: t('admin.status.pendingReview'),
        approved: t('admin.status.approved'),
        rejected: t('admin.status.rejected'),
        changes_requested: t('admin.status.changesRequested'),
    };
    const statusGuidance = {
        pending_review: t('artworks.statusGuidance.pendingReview'),
        approved: t('artworks.statusGuidance.approved'),
        rejected: t('artworks.statusGuidance.rejected'),
        changes_requested: t('artworks.statusGuidance.changesRequested'),
    };
    const { hash } = useLocation();
    useEffect(() => {
        if (hash !== '#submitted-artworks') return;
        document.getElementById('submitted-artworks')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, [hash]);
    const [artworkPage, setArtworkPage] = useState(1);
    const [formStep, setFormStep] = useState(0);
    const formRef = useRef(null);
    const queryClient = useQueryClient();
    const categoriesQuery = useQuery({
        queryKey: ['categories'],
        queryFn: async ({ signal }) => {
            const { data } = await axios.get('/api/v1/categories', { signal });
            return data.data ?? [];
        },
        enabled: user?.role === 'artist' && Boolean(hasProfile),
    });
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
    const categories = categoriesQuery.data ?? [];
    const artworkTypes = artworkTypesQuery.data ?? [];
    const artworks = artworksQuery.data?.data ?? [];
    const hasMoreArtworks = Boolean(artworksQuery.data?.next_page_url);
    const loading = artworksQuery.isPending;
    const loadError = artworksQuery.isError
        ? (artworksQuery.error.response?.status === 403 ? t("artworks.thisAccountCannotManageArtworks") : t('artworks.couldNotLoadArtworksTryAgain'))
        : categoriesQuery.isError ? t("artworks.couldNotLoadCategories") : artworkTypesQuery.isError ? t('artworks.couldNotLoadArtworkTypes') : '';
    const [form, setForm] = useState(emptyArtwork);
    const selectedArtworkType = artworkTypes.find((type) => type.value === form.artwork_type) ?? artworkTypes[0];
    const [image, setImage] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [imageError, setImageError] = useState('');
    const [imagePreview, setImagePreview] = useState('');
    const savingArtworkRef = useRef(false);
    const saveArtworkMutation = useMutation({
        mutationKey: ['artist', 'artworks', 'save', user?.id],
        mutationFn: ({ endpoint, payload }) => axios.post(endpoint, payload, {
            onUploadProgress: (event) => { if (event.total) setUploadProgress(Math.round((event.loaded * 100) / event.total)); },
        }),
    });
    const busy = saveArtworkMutation.isPending;

    useEffect(() => {
        if (!image) { setImagePreview(''); return undefined; }
        const url = window.URL.createObjectURL(image);
        setImagePreview(url);
        return () => window.URL.revokeObjectURL(url);
    }, [image]);

    useEffect(() => {
        if (initialCreate && hasProfile) {
            document.getElementById('artwork-editor')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, [initialCreate, hasProfile]);


    if (user?.role !== 'artist') return null;
    if (profileLoading) return <ArtworkStudioListSkeleton count={3} />;
    if (!hasProfile) return <EmptyState title={t("artworks.completeYourArtistProfileFirst")} description={t("artworks.saveYourProfileDisplayNameBeforeSubmittingAndMa")} action={<Link to="/dashboard/artist/profile" className="text-sm font-bold text-terracotta-strong underline">{t("artworks.completeProfile")}</Link>} />;

    const updateForm = (event) => {
        const { name, value } = event.target;
        setForm((current) => name === 'artwork_type'
            ? { ...current, artwork_type: value, specifications: {} }
            : { ...current, [name]: value });
    };
    const updateSpecification = (key, value) => setForm((current) => ({
        ...current,
        specifications: { ...current.specifications, [key]: value },
    }));
    const nextFormStep = () => {
        const activeStep = formRef.current?.querySelector('[data-wizard-step="' + formStep + '"]');
        const invalidField = activeStep?.querySelector(':invalid');
        if (invalidField) { invalidField.reportValidity(); return; }
        setFormStep((current) => Math.min(2, current + 1));
    };
    const clearImageInput = () => {
        const input = document.getElementById('artwork-image');
        if (input) input.value = '';
    };
    const resetForm = () => {
        setForm(emptyArtwork); setImage(null); setEditingId(null); setFormStep(0); setErrors({}); setImageError(''); setUploadProgress(0); clearImageInput();
    };
    const editArtwork = (item) => {
        setEditingId(item.id);
        setForm({
            title: item.title ?? '', title_en: item.title_en ?? '', description: item.description ?? '', description_en: item.description_en ?? '', city: item.city ?? '', city_en: item.city_en ?? '', category_id: String(item.category?.id ?? ''),
            medium: item.medium ?? '', dimensions: item.dimensions ?? '', year: item.year ? String(item.year) : '',
            price: item.price ?? '', availability: item.availability ?? 'available',
            artwork_type: item.artwork_type ?? 'painting_drawing', specifications: item.specifications ?? {},
        });
        setImage(null); setFormStep(0); clearImageInput(); setErrors({}); setImageError(''); setMessage('');
        document.getElementById('artwork-editor')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const chooseImage = async (event) => {
        const input = event.currentTarget;
        const file = input.files?.[0] ?? null;
        setImageError('');
        setErrors((current) => ({ ...current, image: undefined }));
        if (!file) { setImage(null); return; }
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
            setImageError(t("artworks.onlyJpgPngOrWebpFilesAreAccepted")); input.value = ''; setImage(null); return;
        }
        if (file.size > 5 * 1024 * 1024) {
            setImageError(t("artworks.imageSizeMustNotExceed5Mb")); input.value = ''; setImage(null); return;
        }
        try {
            const dimensions = await new Promise((resolve, reject) => {
                const url = window.URL.createObjectURL(file);
                const preview = new window.Image();
                preview.onload = () => { window.URL.revokeObjectURL(url); resolve({ width: preview.naturalWidth, height: preview.naturalHeight }); };
                preview.onerror = () => { window.URL.revokeObjectURL(url); reject(new Error('invalid-image')); };
                preview.src = url;
            });
            if (dimensions.width > 6000 || dimensions.height > 6000) {
                setImageError(t("artworks.imageDimensionsMustNotExceed60006000PixelsChoos"));
                input.value = ''; setImage(null); return;
            }
            setImage(file);
        } catch {
            setImageError(t("artworks.couldNotReadTheImageChooseAnotherValidJpgPngO"));
            input.value = ''; setImage(null);
        }
    };
    const saveArtwork = async (event) => {
        event.preventDefault();
        if (savingArtworkRef.current) return;
        savingArtworkRef.current = true;
        setErrors({}); setMessage(''); setUploadProgress(0);
        const payload = new FormData();
        Object.entries(form).forEach(([key, value]) => {
            if (key === 'specifications') {
                payload.append(key, JSON.stringify(value ?? {}));
            } else if (value !== '' || ['title_en', 'description_en', 'city', 'city_en'].includes(key)) {
                payload.append(key, value);
            }
        });
        if (image) payload.append('image', image);
        if (editingId) payload.append('_method', 'PATCH');
        try {
            const endpoint = editingId ? '/api/v1/artist/artworks/' + editingId : '/api/v1/artist/artworks';
            const { data } = await saveArtworkMutation.mutateAsync({ endpoint, payload });
            resetForm();
            setMessage(data.message ? t(data.message) : t('artworks.artworkSaved'));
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
                const invalidFields = Object.keys(validationErrors);
                setErrors(validationErrors);
                setFormStep(invalidFields.some((key) => key === 'specifications' || key.startsWith('specifications.') || ['medium', 'dimensions', 'year'].includes(key))
                    ? 1
                    : invalidFields.some((key) => ['title', 'title_en', 'category_id', 'artwork_type', 'description', 'description_en'].includes(key)) ? 0 : 2);
                setMessage(t("artworks.pleaseCorrectTheHighlightedErrors"));
            } else if (error.response?.status === 403) setMessage(t("artworks.theServerDidNotAuthorizeThisAction"));
            else setMessage(t("artworks.couldNotSaveTheArtworkYourFormDataHasBeenPres"));
        } finally {
            savingArtworkRef.current = false;
        }
    };
    const fieldError = (name) => errors[name]?.map((item) => <span key={item} className="mt-1 block text-xs font-normal text-danger">{t(item)}</span>);

    return <div className="w-full">
        <PageHeader
            title={t("artworks.artworkManagement")}
            description={t("artworks.newAndEditedArtworksAreResubmittedForAdministrat")}
        />
        <Container as="section" width="wide" className="space-y-7">
        <section id="artwork-editor" className="border-y border-border bg-transparent py-6 sm:py-8">
            <div className="mb-6 flex flex-wrap items-start justify-between gap-3"><SectionHeader title={editingId ? t('artworks.editArtwork') : t("artworks.createArtwork")} description={t("artworks.requiredFieldsAreMarkedWith")} className="min-w-0 flex-1 border-0 pb-0" />{editingId && <Button variant="outline" size="sm" onClick={resetForm}>{t('artworks.cancelEditing')}</Button>}</div>
            <form ref={formRef} onSubmit={saveArtwork} noValidate className="space-y-7">
                <ol className="grid grid-cols-3 gap-2" aria-label={t('artworks.artworkManagement')}>
                    {[t('artworks.wizard.identity'), t('artworks.wizard.specifications'), t('artworks.wizard.presentation')].map((label, index) => (
                        <li key={label}>
                            <button type="button" onClick={() => index < formStep && setFormStep(index)} aria-current={formStep === index ? 'step' : undefined} className={`w-full border-b-2 px-2 py-3 text-start text-xs font-bold transition-colors ${formStep === index ? 'border-terracotta text-ink' : index < formStep ? 'border-olive text-muted' : 'border-border text-muted'}`}>
                                <span className="me-2">{String(index + 1).padStart(2, '0')}</span>{label}
                            </button>
                        </li>
                    ))}
                </ol>
                <p className="text-xs text-muted">{t('artworks.wizard.stepOf', { current: formStep + 1, total: 3 })}</p>
                {formStep === 0 && <div data-wizard-step="0" className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
                    <FormField label={t('artworks.artworkTitle')} required error={t(errors.title?.[0])}><TextInput name="title" value={form.title} onChange={updateForm} required maxLength={160} /></FormField>
                    <FormField label={t('artworks.artworkTitleEnglish')} error={t(errors.title_en?.[0])}><TextInput name="title_en" value={form.title_en} onChange={updateForm} maxLength={160} dir="ltr" className="text-start" /></FormField>
                    <FormField label={t('artworks.label')} required error={t(errors.category_id?.[0])}><SelectField name="category_id" value={form.category_id} onChange={updateForm} required><option value="">{t('artworks.chooseACategory')}</option>{categories.map((category) => <option key={category.id} value={category.id}>{locale === 'en' ? (category.name_en || category.name) : category.name}</option>)}</SelectField></FormField>
                    <FormField label={t('artworks.wizard.chooseArtworkType')} required error={t(errors.artwork_type?.[0])}><SelectField name="artwork_type" value={form.artwork_type} onChange={updateForm} required><option value="">{t('artworks.wizard.chooseArtworkType')}</option>{artworkTypes.map((type) => <option key={type.value} value={type.value}>{artworkTypeLabels[type.value] ?? type.value}</option>)}</SelectField></FormField>
                    <FormField label={t('artworks.artworkDescription')} error={t(errors.description?.[0])} className="sm:col-span-2"><TextareaField name="description" value={form.description} onChange={updateForm} rows={4} maxLength={3000} /></FormField>
                    <FormField label={t('artworks.artworkDescriptionEnglish')} error={t(errors.description_en?.[0])} className="sm:col-span-2"><TextareaField name="description_en" value={form.description_en} onChange={updateForm} rows={4} maxLength={3000} dir="ltr" className="text-start" /></FormField>
                </div>}
                {formStep === 1 && <div data-wizard-step="1" className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
                    <p className="text-sm leading-7 text-muted sm:col-span-2">{selectedArtworkType ? artworkTypeLabels[selectedArtworkType.value] : ''}</p>
                    <FormField label={t('artworks.mediumMaterials')} error={t(errors.medium?.[0])}><TextInput name="medium" value={form.medium} onChange={updateForm} maxLength={120} placeholder={t('artworks.eGOilPaintWatercolour')} /></FormField>
                    <FormField label={t('artworks.dimensions')} error={t(errors.dimensions?.[0])}><TextInput name="dimensions" value={form.dimensions} onChange={updateForm} maxLength={120} placeholder={t('artworks.eG5070Cm')} /></FormField>
                    <FormField label={t('artworks.yearCreated')} error={t(errors.year?.[0])}><TextInput name="year" type="number" value={form.year} onChange={updateForm} min="1000" max={new Date().getFullYear() + 1} /></FormField>
                    {selectedArtworkType?.fields?.map((field) => (
                        <FormField key={field.key} label={specificationFieldLabels[field.key] ?? field.key} error={t(errors['specifications.' + field.key]?.[0])}>
                            {field.type === 'boolean' ? (
                                <SelectField value={String(form.specifications?.[field.key] ?? '')} onChange={(event) => updateSpecification(field.key, event.target.value === '' ? '' : event.target.value === 'true')}>
                                    <option value="">{t('artworks.statusNotSpecified')}</option><option value="true">{t('artworks.wizard.yes')}</option><option value="false">{t('artworks.wizard.no')}</option>
                                </SelectField>
                            ) : (
                                <TextInput type={field.type === 'number' || field.type === 'integer' ? 'number' : 'text'} value={form.specifications?.[field.key] ?? ''} onChange={(event) => updateSpecification(field.key, event.target.value)} min={field.type === 'number' || field.type === 'integer' ? '0' : undefined} step={field.type === 'integer' ? '1' : field.type === 'number' ? '0.01' : undefined} maxLength={field.max} />
                            )}
                        </FormField>
                    ))}
                </div>}
                {formStep === 2 && <div data-wizard-step="2" className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
                    <FormField label={t('artworks.artworkCity')} error={t(errors.city?.[0])}><TextInput name="city" value={form.city} onChange={updateForm} maxLength={120} /></FormField>
                    <FormField label={t('artworks.artworkCityEnglish')} error={t(errors.city_en?.[0])}><TextInput name="city_en" value={form.city_en} onChange={updateForm} maxLength={120} dir="ltr" className="text-start" /></FormField>
                    <FormField label={t('artworks.priceIrr')} error={t(errors.price?.[0])}><TextInput name="price" type="number" value={form.price} onChange={updateForm} min="0" step="1" /></FormField>
                    <FormField label={t('artworks.availability')} required><SelectField name="availability" value={form.availability} onChange={updateForm}><option value="available">{t('artworks.available')}</option><option value="sold">{t('artworks.sold')}</option><option value="not_for_sale">{t('artworks.notForSale')}</option></SelectField></FormField>
                    <div className="sm:col-span-2">
                        <label htmlFor="artwork-image" className="block text-sm font-semibold text-ink">{t('artworks.artworkImage')} {editingId ? t('artworks.optionalToReplaceTheImage') : '*'}</label>
                        <FileInput id="artwork-image" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" required={!editingId} onChange={chooseImage} aria-describedby="artwork-image-help" className="mt-2 bg-canvas px-3 py-3 file:ms-3" />
                        <p id="artwork-image-help" className="mt-2 text-xs leading-6 text-muted">{t('artworks.jpgJpegPngOrWebpUpTo5MbAnd60006000PixelsIm')}</p>
                        {fieldError('image')}{imageError && <p role="alert" className="mt-1 text-xs text-danger">{imageError}</p>}
                        {imagePreview && <div className="mt-4 max-w-sm border-y border-border bg-paper p-2"><MediaImage src={imagePreview} alt={t('artworks.selectedImagePreview')} className="aspect-artwork max-h-64 w-full" imageClassName="object-cover" loading="eager" /></div>}
                        <UploadFeedback fileName={image?.name} status={busy ? 'uploading' : uploadProgress === 100 ? 'success' : 'idle'} progress={uploadProgress} />
                    </div>
                </div>}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                    <div className="flex gap-2">
                        {formStep > 0 && <Button type="button" variant="outline" onClick={() => setFormStep((current) => current - 1)}>{t('artworks.wizard.previousStep')}</Button>}
                        {formStep < 2 && <Button type="button" onClick={nextFormStep}>{t('artworks.wizard.nextStep')}</Button>}
                        {formStep === 2 && <Button type="submit" disabled={busy || Boolean(imageError)} loading={busy}>{editingId ? t('artworks.saveAndResubmitForReview') : t('artworks.submitArtworkForReview')}</Button>}
                    </div>
                    {message && <p role="status" className="text-sm text-muted">{message}</p>}
                </div>
            </form>
        </section>
        <section id="submitted-artworks" className="scroll-mt-24 space-y-4">
            <SectionHeader title={t("artworks.yourSubmittedArtworks")} actions={<Button variant="outline" size="sm" onClick={() => artworksQuery.refetch()} disabled={loading}>{t("artworks.refresh")}</Button>} />
            {loadError && <ErrorState title={t("artworks.couldNotLoadArtworks")} description={t(loadError)} onRetry={() => { artworksQuery.refetch(); categoriesQuery.refetch(); }} />}
            {loading ? <ArtworkStudioListSkeleton count={3} /> : artworks.length === 0 ? <EmptyState title={t("artworks.youHaveNotSubmittedAnyArtworksYet")} description={t("artworks.useTheFormAboveToSubmitYourFirstArtworkForRev")} /> :
                <MediaCollection gridClassName="grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3" masonryClassName="gap-6 xl:columns-3" listClassName="gap-4" label={t('public.yourSubmittedArtworks')}>{artworks.map((item) => <article key={item.id} className="min-w-0 border-b border-border pb-6">
                    <div className="relative flex aspect-artwork items-center justify-center overflow-hidden border border-border bg-[linear-gradient(145deg,var(--color-surface-muted),var(--color-paper))] p-0"><MediaImage src={item.image_url} alt={locale === 'en' ? (item.title_en || item.title) : item.title} className="h-full w-full" imageClassName="object-cover" loading="lazy" decoding="async" /></div>
                    <div className="space-y-3 pt-4"><div className="flex flex-wrap items-start justify-between gap-2"><h3 className="font-bold">{locale === 'en' ? (item.title_en || item.title) : item.title}</h3><Badge variant={item.status === 'approved' ? 'success' : item.status === 'rejected' ? 'danger' : item.status === 'changes_requested' ? 'warning' : 'neutral'}>{statusLabels[item.status] ?? item.status}</Badge></div>
                        <p className="text-xs text-muted">{locale === 'en' ? (item.category?.name_en || item.category?.name) : item.category?.name}</p>
                        {(item.city || item.city_en) && <p className="text-xs text-muted">{locale === 'en' ? (item.city_en || item.city) : item.city}</p>}
                        <p className="text-xs leading-6 text-muted">{statusGuidance[item.status] ?? t('artworks.statusGuidance.default')}</p>
                        {item.rejection_note && <div className="border-s-2 border-danger bg-surface-muted p-3 text-xs leading-6 text-danger"><p className="mb-1 font-bold">{t("artworks.administratorFeedback")}</p>{item.rejection_note}</div>}
                        <Button variant="outline" size="sm" onClick={() => editArtwork(item)}>{t("public.editArtwork")}</Button></div>
                </article>)}</MediaCollection>}
            {artworks.length > 0 && !loading && (
                <nav aria-label={t("artworks.submittedArtworkPages")} className="flex items-center justify-center gap-3 border-t border-border pt-6">
                    <Button variant="outline" size="sm" disabled={loading || artworkPage <= 1} onClick={() => setArtworkPage((current) => Math.max(1, current - 1))}>{t("artworks.previous")}</Button>
                    <span className="text-xs text-muted">صفحه {(artworksQuery.data?.current_page ?? artworkPage).toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')}</span>
                    <Button variant="outline" size="sm" disabled={loading || !hasMoreArtworks} onClick={() => setArtworkPage((current) => current + 1)}>{t("artworks.next")}</Button>
                </nav>
            )}
        </section>
    </Container>
    </div>;
}
