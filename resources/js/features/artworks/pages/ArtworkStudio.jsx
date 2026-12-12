import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Crop, Plus, Trash2, X } from 'lucide-react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '../../../shared/api/httpClient';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../../shared/i18n';
import { Badge, Button, EmptyState, ErrorState, FormField, TextInput, TextareaField, FileInput, UploadFeedback, MediaImage, SelectField, Container, PageHeader, Dialog, DialogContent, DialogTitle, DialogDescription } from '../../../shared/ui';
import { ArtworkStudioListSkeleton } from '../components/skeletons';
import { MediaCollection } from '../../../shared/ui';
import { useScrollOverflow } from '../../../shared/hooks';

const emptyArtwork = {
    title: '', description: '', medium: '', dimensions: '', year: '', price: '',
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
    const artworkUploadSectionRef = useRef(null);
    const savingArtworkRef = useRef(false);
    const [artworkPage, setArtworkPage] = useState(1);
    const [form, setForm] = useState(emptyArtwork);
    const [specificationsByType, setSpecificationsByType] = useState({});
    const [imageFiles, setImageFiles] = useState([]);
    const [existingImages, setExistingImages] = useState([]);
    const [galleryOrder, setGalleryOrder] = useState([]);
    const [galleryAnnouncement, setGalleryAnnouncement] = useState('');
    const [imagePreviews, setImagePreviews] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [imageError, setImageError] = useState('');
    const [successInfo, setSuccessInfo] = useState(null);
    const [successDialogOpen, setSuccessDialogOpen] = useState(false);
    const [activePreview, setActivePreview] = useState(0);
    const [cropDialogOpen, setCropDialogOpen] = useState(false);
    const [cropSource, setCropSource] = useState(null);
    const [cropNaturalSize, setCropNaturalSize] = useState({ width: 0, height: 0 });
    const [cropZoom, setCropZoom] = useState(1);
    const [cropPan, setCropPan] = useState({ x: 0, y: 0 });
    const cropImageRef = useRef(null);
    const cropViewportRef = useRef(null);
    const cropDragRef = useRef(null);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [artworkToDelete, setArtworkToDelete] = useState(null);
    const [deleteError, setDeleteError] = useState('');
    const editDialogScrollRef = useRef(null);
    const editDialogFades = useScrollOverflow(editDialogScrollRef, {
        axis: 'vertical',
        enabled: editDialogOpen,
        contentKey: [editingId, existingImages.length, imageFiles.length].join('|'),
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

    const deleteArtworkMutation = useMutation({
        mutationKey: ['artist', 'artworks', 'delete', user?.id],
        mutationFn: (artworkId) => axios.delete(`/api/v1/artist/artworks/${artworkId}`),
        onSuccess: async () => {
            const deletedTitle = artworkToDelete?.title ?? '';
            await queryClient.invalidateQueries({ queryKey: ['artist', 'artworks', user?.id] });
            setDeleteDialogOpen(false);
            setArtworkToDelete(null);
            setDeleteError('');
            setSuccessInfo({ kind: 'deleted', title: deletedTitle });
            setSuccessDialogOpen(true);
        },
        onError: (error) => {
            setDeleteError(error.response?.status === 403
                ? t('artworks.cannotDeleteThisArtwork')
                : t('artworks.couldNotDeleteArtwork'));
        },
    });

    useEffect(() => {
        const urls = imageFiles.map((file) => window.URL.createObjectURL(file));
        setImagePreviews(urls);
        return () => urls.forEach((url) => window.URL.revokeObjectURL(url));
    }, [imageFiles]);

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
            const firstNewIndex = imageFiles.length;
            setImageFiles((current) => [...current, ...selected]);
            setGalleryOrder((current) => [...current, ...selected.map((_, index) => `new:${firstNewIndex + index}`)]);
            setActivePreview(0);
        } catch (error) {
            setImageError(error.message);
            event.currentTarget.value = '';
        }
    };
    const removeImage = (index) => {
        const item = previewItems[index];
        if (!item) return;
        if (item.existing) {
            setExistingImages((current) => current.filter((image) => `existing:${image.id}` !== item.key));
            setGalleryOrder((current) => current.filter((key) => key !== item.key));
        } else {
            const fileIndex = Number(item.key.slice(4));
            setImageFiles((current) => current.filter((_, currentIndex) => currentIndex !== fileIndex));
            setGalleryOrder((current) => current.filter((key) => key !== item.key).map((key) => {
                if (!key.startsWith('new:')) return key;
                const currentIndex = Number(key.slice(4));
                return currentIndex > fileIndex ? `new:${currentIndex - 1}` : key;
            }));
        }
        setActivePreview((current) => Math.max(0, Math.min(current > index ? current - 1 : current, previewItems.length - 2)));
        const input = document.getElementById('artwork-images');
        if (input) input.value = '';
    };
    const moveImage = (index, direction) => {
        const target = index + direction;
        if (target < 0 || target >= galleryOrder.length) return;
        setGalleryOrder((current) => {
            const next = [...current];
            [next[index], next[target]] = [next[target], next[index]];
            return next;
        });
        setActivePreview((current) => current === index ? target : current === target ? index : current);
        setGalleryAnnouncement(t('artworks.imageMovedToPosition', { number: target + 1 }));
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
        setGalleryOrder([]);
        setGalleryAnnouncement('');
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
    };
    const requestDeleteArtwork = (item) => {
        setArtworkToDelete(item);
        setDeleteError('');
        setDeleteDialogOpen(true);
    };
    const confirmDeleteArtwork = () => {
        if (!artworkToDelete || deleteArtworkMutation.isPending) return;
        deleteArtworkMutation.mutate(artworkToDelete.id);
    };

    const editArtwork = (item) => {
        setEditingId(item.id);
        setSpecificationsByType({ [item.artwork_type ?? 'painting_drawing']: item.specifications ?? {} });
        setForm({
            ...emptyArtwork,
            title: item.title ?? '', description: item.description ?? '',
            medium: item.medium ?? '', dimensions: item.dimensions ?? '',
            year: item.year ? String(item.year) : '', price: item.price ?? '',
            availability: item.availability ?? 'available',
            artwork_type: item.artwork_type ?? 'painting_drawing',
            specifications: item.specifications ?? {},
        });
        setImageFiles([]);
        const images = (item.images ?? (item.image_url ? [{ id: 'primary', url: item.image_url }] : [])).map((image) => image);
        setExistingImages(images);
        setGalleryOrder(images.map((image) => `existing:${image.id}`));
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
        if (previewItems.length === 0) clientErrors.images = ['artworks.imageRequired'];
        if (Object.keys(clientErrors).length > 0) {
            setErrors(clientErrors);
            setMessage(t('artworks.pleaseCorrectTheHighlightedErrors'));
            requestAnimationFrame(() => {
                if (clientErrors.images) {
                    artworkUploadSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    document.getElementById('artwork-images')?.focus?.({ preventScroll: true });
                    return;
                }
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
        const filesToUpload = editingId ? imageFiles : galleryOrder.filter((key) => key.startsWith('new:')).map((key) => imageFiles[Number(key.slice(4))]).filter(Boolean);
        filesToUpload.forEach((file) => payload.append('images[]', file));
        if (editingId) {
            payload.append('_method', 'PATCH');
            galleryOrder.forEach((key) => payload.append('image_order[]', key));
        }
        try {
            const endpoint = editingId ? '/api/v1/artist/artworks/' + editingId : '/api/v1/artist/artworks';
            const { data } = await saveArtworkMutation.mutateAsync({ endpoint, payload });
            const submittedTitle = form.title;
            resetForm();
            if (wasEditing) {
                setSuccessInfo({ kind: 'submitted', title: submittedTitle, message: data.message ? t(data.message) : t('artworks.submittedForReview') });
                setSuccessDialogOpen(true);
            } else {
                setSuccessInfo({ kind: 'submitted', title: submittedTitle, message: data.message ? t(data.message) : t('artworks.submittedForReview') });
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
    const previewItems = galleryOrder.map((key) => {
        if (key.startsWith('existing:')) {
            const image = existingImages.find((item) => String(item.id) === key.slice(9));
            return image ? { key, src: image.url, name: '', existing: true } : null;
        }
        const index = Number(key.slice(4));
        const src = imagePreviews[index];
        return src ? { key, src, name: imageFiles[index]?.name ?? '', existing: false } : null;
    }).filter(Boolean);

    const openCropEditor = () => {
        const selectedImage = previewItems[activePreview];
        if (!selectedImage) return;
        setCropSource({ key: selectedImage.key, src: selectedImage.src, name: selectedImage.name || 'artwork-image' });
        setCropNaturalSize({ width: 0, height: 0 });
        setCropZoom(1);
        setCropPan({ x: 0, y: 0 });
        setCropDialogOpen(true);
    };
    const getCropGeometry = () => {
        const image = cropImageRef.current;
        const viewport = cropViewportRef.current;
        if (!image?.naturalWidth || !image?.naturalHeight || !viewport) return null;
        const width = viewport.clientWidth;
        const height = viewport.clientHeight;
        const baseScale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
        const renderedWidth = image.naturalWidth * baseScale * cropZoom;
        const renderedHeight = image.naturalHeight * baseScale * cropZoom;
        return { width, height, renderedWidth, renderedHeight,
            left: (width - renderedWidth) / 2 + cropPan.x * Math.max(0, renderedWidth - width) / 2,
            top: (height - renderedHeight) / 2 + cropPan.y * Math.max(0, renderedHeight - height) / 2,
            sourceWidth: width / (baseScale * cropZoom), sourceHeight: height / (baseScale * cropZoom) };
    };
    const handleCropPointerDown = (event) => {
        const geometry = getCropGeometry();
        if (!geometry) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        cropDragRef.current = { x: event.clientX, y: event.clientY, pan: cropPan, geometry };
    };
    const handleCropPointerMove = (event) => {
        const drag = cropDragRef.current;
        if (!drag) return;
        const overflowX = Math.max(0, drag.geometry.renderedWidth - drag.geometry.width);
        const overflowY = Math.max(0, drag.geometry.renderedHeight - drag.geometry.height);
        setCropPan({
            x: Math.max(-1, Math.min(1, drag.pan.x + (overflowX ? (event.clientX - drag.x) / (overflowX / 2) : 0))),
            y: Math.max(-1, Math.min(1, drag.pan.y + (overflowY ? (event.clientY - drag.y) / (overflowY / 2) : 0))),
        });
    };
    const applyMainImageCrop = async () => {
        const image = cropImageRef.current;
        const geometry = getCropGeometry();
        if (!image || !geometry || !cropSource) return;
        const canvas = document.createElement('canvas');
        canvas.width = 900; canvas.height = 1200;
        const sourceX = (image.naturalWidth - geometry.sourceWidth) / 2 - cropPan.x * Math.max(0, image.naturalWidth - geometry.sourceWidth) / 2;
        const sourceY = (image.naturalHeight - geometry.sourceHeight) / 2 - cropPan.y * Math.max(0, image.naturalHeight - geometry.sourceHeight) / 2;
        const context = canvas.getContext('2d');
        if (!context) return;
        context.drawImage(image,
            Math.max(0, Math.min(image.naturalWidth - geometry.sourceWidth, sourceX)),
            Math.max(0, Math.min(image.naturalHeight - geometry.sourceHeight, sourceY)),
            geometry.sourceWidth, geometry.sourceHeight, 0, 0, canvas.width, canvas.height);
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.92));
        if (!blob) { setImageError(t('artworks.cropFailed')); return; }
        const fileName = (cropSource.name || 'artwork-image').replace(/\.[^.]+$/, '') + '-cropped.jpg';
        const croppedFile = new File([blob], fileName, { type: 'image/jpeg', lastModified: Date.now() });
        if (cropSource.key.startsWith('existing:')) {
            const nextIndex = imageFiles.length;
            setExistingImages((current) => current.filter((item) => 'existing:' + item.id !== cropSource.key));
            setImageFiles((current) => [...current, croppedFile]);
            setGalleryOrder((current) => current.map((key) => key === cropSource.key ? 'new:' + nextIndex : key));
        } else {
            const fileIndex = Number(cropSource.key.slice(4));
            setImageFiles((current) => current.map((file, index) => index === fileIndex ? croppedFile : file));
        }
        setCropDialogOpen(false);
        setCropSource(null);
    };
    const editorPanel = (inDialog = false) => (
            <section className="border-y border-border py-6 sm:py-8">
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
                            <Button variant="outline" onClick={() => navigate('/dashboard/artist/artworks')}>{t('artworks.viewMyArtworks')}</Button>
                        </div>
                    </div>
                ) : (
                    <>
                                        <form id={inDialog ? 'artwork-edit-form' : undefined} ref={formRef} onSubmit={saveArtwork} noValidate className="space-y-6">

<section ref={artworkUploadSectionRef} aria-labelledby="artwork-images-heading" data-field-required="true" data-field-invalid={errors.images?.length || errors.image?.length ? "true" : undefined} className="space-y-3">
    <div><p className="text-xs font-bold tracking-[.12em] text-terracotta-strong">{t('artworks.stepOne')}</p><h3 id="artwork-images-heading" className="mt-1 text-lg font-black">{t('artworks.artworkGallery')}</h3><p className="mt-1 text-sm leading-6 text-muted">{t('artworks.uploadUpToFiveImages')}</p></div>
    <div className="space-y-3">
        <p className="text-xs leading-5 text-muted">{t('artworks.galleryOrderingHint')}</p>
        {previewItems.length > 0 && (
            <div className="grid grid-cols-1 gap-4">
                <div className="min-w-0">
                    <div dir={locale === 'fa' ? 'rtl' : 'ltr'} className="relative mx-auto flex w-full max-w-[34rem] items-center justify-center gap-2">
                        <button type="button" onClick={() => setActivePreview((value) => Math.max(0, value - 1))} disabled={activePreview <= 0} aria-label={t('artworks.previousImage')} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border bg-paper text-ink shadow-sm transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus">
                            {locale === 'fa' ? <ArrowRight size={18} aria-hidden="true" /> : <ArrowLeft size={18} aria-hidden="true" />}
                        </button>
                        <div className={`overflow-hidden border border-border bg-surface-muted ${inDialog ? "aspect-[3/4] h-[min(30dvh,18rem)] w-[min(22.5dvh,13.5rem)] max-w-full" : "aspect-[3/4] w-full max-w-[30rem]"}`}>
                            <MediaImage src={previewItems[Math.min(activePreview, previewItems.length - 1)]?.src} alt={previewItems[Math.min(activePreview, previewItems.length - 1)]?.name || t('artworks.selectedImagePreview')} className="h-full w-full" imageClassName="h-full w-full object-contain" loading="eager" />
                        </div>
                        <button type="button" onClick={() => setActivePreview((value) => Math.min(previewItems.length - 1, value + 1))} disabled={activePreview >= previewItems.length - 1} aria-label={t('artworks.nextImage')} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border bg-paper text-ink shadow-sm transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus">
                            {locale === 'fa' ? <ArrowLeft size={18} aria-hidden="true" /> : <ArrowRight size={18} aria-hidden="true" />}
                        </button>
                    </div>
                    <div className="mt-2 flex items-center justify-center gap-3">
                        <Button size="sm" variant="outline" onClick={openCropEditor}><Crop size={14} aria-hidden="true" />{t('artworks.cropImage')}</Button>
                        <span className="text-xs font-bold tabular-nums" aria-live="polite">{activePreview + 1} / {previewItems.length}</span>
                        <span className="sr-only" aria-live="polite">{galleryAnnouncement}</span>
                    </div>
                </div>
                <div role="group" aria-label={t('artworks.reorderGalleryImages')} className="flex w-full min-w-0 gap-2 overflow-x-auto pb-2">
                    {previewItems.map((item, index) => <div key={item.key} className={`relative shrink-0 rounded-sm border border-border bg-paper p-1.5 ${inDialog ? "w-[calc((100vw-5rem)/3.5)] md:w-[5.5rem]" : "w-28 sm:w-32"}`}>
                        <button type="button" onClick={() => setActivePreview(index)} aria-label={t('artworks.showImageNumber', { number: index + 1 })} aria-pressed={activePreview === index} className={`block w-full overflow-hidden rounded-sm border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 ${activePreview === index ? 'border-terracotta' : 'border-border hover:border-ink/50'}`}>
                            <MediaImage src={item.src} alt="" className="aspect-[3/4] w-full" imageClassName="h-full w-full object-contain" loading="lazy" decoding="async" />
                        </button>
                        <div className="mt-1.5 flex flex-col items-center gap-1">
                            <span className="text-[11px] font-semibold tabular-nums text-muted">{index + 1}/{previewItems.length}</span>
                            <div className="flex items-center justify-center gap-0.5" dir="ltr">
                                <button type="button" onClick={() => moveImage(index, -1)} disabled={index === 0} aria-label={t('artworks.moveImageEarlier', { number: index + 1 })} className="grid h-7 w-7 shrink-0 place-items-center rounded-sm text-ink hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"><ArrowLeft size={14} aria-hidden="true" /></button>
                                <button type="button" onClick={() => moveImage(index, 1)} disabled={index === previewItems.length - 1} aria-label={t('artworks.moveImageLater', { number: index + 1 })} className="grid h-7 w-7 shrink-0 place-items-center rounded-sm text-ink hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"><ArrowRight size={14} aria-hidden="true" /></button>
                            </div>
                            <button type="button" onClick={() => removeImage(index)} aria-label={t('artworks.removeImageNumber', { number: index + 1 })} className="absolute end-2 top-2 z-10 grid h-7 w-7 place-items-center rounded-full border border-danger/30 bg-paper text-danger shadow-md transition-colors hover:border-danger hover:bg-danger hover:text-white disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus" title={t('artworks.removeImageNumber', { number: index + 1 })}><Trash2 size={14} aria-hidden="true" /></button>
                        </div>
                    </div>)}
                    {existingImages.length + imageFiles.length < 5 && <label htmlFor="artwork-images" className={`flex aspect-[3/4] shrink-0 cursor-pointer flex-col items-center justify-center gap-2 rounded-sm border-2 border-dashed border-border bg-surface-muted/40 p-2 text-center transition-colors hover:border-terracotta hover:bg-surface-muted focus-within:ring-2 focus-within:ring-focus ${inDialog ? "w-[calc((100vw-5rem)/3.5)] md:w-[5.5rem]" : "w-28 sm:w-32"}`}>
                        <span className="grid h-9 w-9 place-items-center rounded-full border border-border bg-paper text-terracotta-strong shadow-sm"><Plus size={18} aria-hidden="true" /></span>
                        <span className="text-xs font-bold leading-4 text-ink">{t('artworks.uploadYourArtwork')}</span>
                    </label>}
                </div>
            </div>
        )}
        <FileInput id="artwork-images" aria-invalid={Boolean(errors.images || errors.image)} multiple disabled={existingImages.length + imageFiles.length >= 5} accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" required={!editingId && imageFiles.length === 0} onChange={chooseImages} aria-describedby="artwork-images-help" className="sr-only" />
        {previewItems.length === 0 && existingImages.length + imageFiles.length < 5 && (
            <div className="flex justify-center">
                <label htmlFor="artwork-images" className={`flex aspect-[3/4] w-full max-w-[14rem] cursor-pointer flex-col items-center justify-center gap-3 rounded-sm border-2 border-dashed ${errors.images?.length ? 'border-danger bg-danger/5' : 'border-border bg-surface-muted/40'} p-5 text-center transition-colors hover:border-terracotta hover:bg-surface-muted focus-within:ring-2 focus-within:ring-focus`}>
                    <span className="grid h-12 w-12 place-items-center rounded-full border border-border bg-paper text-terracotta-strong shadow-sm"><Plus size={22} aria-hidden="true" /></span>
                    <span className="text-sm font-bold text-ink">{t('artworks.uploadYourArtwork')}</span>
                    <span className="text-xs leading-5 text-muted">{t('artworks.imageGalleryUploadHelp')}</span>
                </label>
            </div>
        )}
        <div className="space-y-2 pt-2">
            {previewItems.length > 0 && <p className="text-xs font-semibold text-ink">{t('artworks.artworkImages')} {!editingId && '*'}</p>}
            <p id="artwork-images-help" className="text-xs leading-6 text-muted">{t('artworks.imageGalleryUploadHelp')}</p>
            {fieldError('images')}{fieldError('image')}{imageError && <p role="alert" className="text-xs text-danger">{imageError}</p>}
        </div>
        <UploadFeedback fileName={imageFiles.map((file) => file.name).join(', ')} status={busy ? 'uploading' : uploadProgress === 100 ? 'success' : 'idle'} progress={uploadProgress} />
    </div>
</section>

<section aria-labelledby="artwork-story-heading" className="space-y-3">
                                <div><p className="text-xs font-bold tracking-[.12em] text-terracotta-strong">{t('artworks.stepTwo')}</p><h3 id="artwork-story-heading" className="mt-1 text-lg font-black">{t('artworks.artworkStory')}</h3><p className="mt-1 text-sm leading-6 text-muted">{t('artworks.describeTheWorkClearly')}</p></div>
                                <div className="grid grid-cols-2 gap-3">
                                    <FormField label="artworks.artworkType" required error={errors.artwork_type?.[0]} className="col-span-2 gap-1.5">
                                        <SelectField translateOptions={false} name="artwork_type" value={form.artwork_type} onChange={updateForm} required aria-invalid={Boolean(errors.artwork_type?.length)} className="min-h-10 px-2.5 py-1.5">
                                            <option value="">{t('artworks.chooseArtworkType')}</option>
                                            {artworkTypes.map((type) => <option key={type.value} value={type.value}>{artworkTypeLabels[type.value] ?? type.value}</option>)}
                                        </SelectField>
                                    </FormField>
                                    {selectedArtworkType && <p className="col-span-2 text-xs leading-5 text-muted">{typeLabel} — {t('artworks.typeSpecificFieldsHint')}</p>}
                                    {bilingualField({ name: 'title', label: 'artworks.artworkTitle', required: true })}
                                    {bilingualField({ name: 'description', label: 'artworks.artworkDescription', multiline: true, rows: 3, maxLength: 3000, className: 'col-span-2' })}
                                </div>
                            </section>

                            <div className="border-t border-border" />

<section aria-labelledby="artwork-specs-heading" className="space-y-3">
                                <div><p className="text-xs font-bold tracking-[.12em] text-terracotta-strong">{t('artworks.stepThree')}</p><h3 id="artwork-specs-heading" className="mt-1 text-lg font-black">{t('artworks.artisticSpecifications')}</h3><p className="mt-1 text-sm leading-6 text-muted">{t('artworks.specificationsChangeWithArtworkType')}</p></div>
                                <div className={`grid grid-cols-2 gap-3 ${inDialog ? "sm:grid-cols-2 xl:grid-cols-2" : "sm:grid-cols-3 xl:grid-cols-4"}`}>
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
                                                </>
                                            ) : <TextInput type="number" value={form.specifications?.[key] ?? ''} onChange={(event) => updateSpecification(key, event.target.value)} min="0" step={field.type === 'integer' ? '1' : '0.01'} className="min-h-10 px-2.5 py-1.5" />}
                                        </FormField>;
                                    })}
                                </div>
                            </section>

                            <div className="border-t border-border" />

<section aria-labelledby="artwork-context-heading" className="space-y-3">
                                <div><p className="text-xs font-bold tracking-[.12em] text-terracotta-strong">{t('artworks.stepFour')}</p><h3 id="artwork-context-heading" className="mt-1 text-lg font-black">{t('artworks.contextAndAvailability')}</h3></div>
                                <div className={`grid grid-cols-2 gap-3 ${inDialog ? "sm:grid-cols-2 xl:grid-cols-2" : "sm:grid-cols-3 xl:grid-cols-4"}`}>
                                    <FormField label="artworks.priceIrr" error={errors.price?.[0]} className="gap-1.5"><TextInput name="price" type="number" value={form.price} onChange={updateForm} min="0" step="1" className="min-h-10 px-2.5 py-1.5" /></FormField>
                                    <FormField label="artworks.availability" required error={errors.availability?.[0]} className="gap-1.5"><SelectField translateOptions={false} name="availability" value={form.availability} onChange={updateForm} className="min-h-10 px-2.5 py-1.5"><option value="available">{t('artworks.available')}</option><option value="sold">{t('artworks.sold')}</option><option value="not_for_sale">{t('artworks.notForSale')}</option></SelectField></FormField>
                                </div>
                            </section>

                            <div className="border-t border-border" />

{!inDialog && <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                                {message && <p role="alert" className="text-sm text-danger">{message}</p>}
                                <Button type="submit" disabled={busy || Boolean(imageError)} loading={busy}>{editingId ? t('artworks.saveAndResubmitForReview') : t('artworks.submitArtworkForReview')}</Button>
                            </div>}
                        </form>
                    </>
                )}
            </section>
    );

    return <div className="w-full">
        <PageHeader
            title={t(initialCreate ? "artworks.createArtwork" : "artworks.artworkManagement")}
            description={t(initialCreate ? "artworks.requiredFieldsAreMarkedWith" : "artworks.newAndEditedArtworksAreResubmittedForAdministrat")}
            actions={!initialCreate ? <Button variant="outline" size="sm" onClick={() => { artworksQuery.refetch(); artworkTypesQuery.refetch(); }} loading={loading}>{t("common.refresh")}</Button> : undefined}
        />
        <Container as="section" width="wide" className="space-y-6">
            {initialCreate && editorPanel()}

            {!initialCreate && <section className="space-y-4">
                {message && <p role="status" className="border-s-2 border-success bg-surface-muted px-3 py-2 text-sm text-success">{message}</p>}
                {loadError && <ErrorState title={t('artworks.couldNotLoadArtworks')} description={loadError} onRetry={() => { artworksQuery.refetch(); artworkTypesQuery.refetch(); }} />}
                {loading ? <ArtworkStudioListSkeleton count={3} /> : artworks.length === 0 ? <EmptyState title={t('artworks.youHaveNotSubmittedAnyArtworksYet')} description={t('artworks.useTheFormAboveToSubmitYourFirstArtworkForRev')} action={<Link to="/dashboard/artist/artworks/new" className="text-sm font-bold text-terracotta-strong underline">{t('artworks.createArtwork')}</Link>} /> :
                    <MediaCollection gridClassName="grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3" masonryClassName="gap-6 xl:columns-3" listClassName="gap-4" label="public.yourSubmittedArtworks">{artworks.map((item) => <article key={item.id} className="min-w-0 border-b border-border pb-6">
                        <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden border border-border bg-[linear-gradient(145deg,var(--color-surface-muted),var(--color-paper))] p-0"><MediaImage src={item.image_url} alt={item.title} className="h-full w-full" imageClassName="object-contain" loading="lazy" decoding="async" /></div>
                        <div className="space-y-3 pt-4"><div className="flex flex-wrap items-start justify-between gap-2"><h3 className="font-bold">{item.title}</h3><Badge variant={item.status === 'approved' ? 'success' : item.status === 'rejected' ? 'danger' : item.status === 'changes_requested' ? 'warning' : 'neutral'}>{statusLabels[item.status] ?? item.status}</Badge></div>
                            <p className="text-xs text-muted">{artworkTypeLabels[item.artwork_type] ?? t('artworks.artworkType')}</p>
                            <p className="text-xs leading-6 text-muted">{statusGuidance[item.status] ?? t('artworks.statusGuidance.default')}</p>
                            {item.rejection_note && <div className="border-s-2 border-danger bg-surface-muted p-3 text-xs leading-6 text-danger"><p className="mb-1 font-bold">{t('artworks.administratorFeedback')}</p>{item.rejection_note}</div>}
                            <div className="flex flex-wrap items-center gap-2">
                                <Button variant="outline" size="sm" onClick={() => editArtwork(item)}>{t('public.editArtwork')}</Button>
                                <Button variant="danger" size="sm" onClick={() => requestDeleteArtwork(item)}><Trash2 size={14} aria-hidden="true" />{t('artworks.deleteArtwork')}</Button>
                            </div>
                        </div>
                    </article>)}</MediaCollection>}
                {artworks.length > 0 && !loading && <nav aria-label={t('artworks.submittedArtworkPages')} className="flex items-center justify-center gap-3 border-t border-border pt-6">
                    <Button variant="outline" size="sm" disabled={loading || artworkPage <= 1} onClick={() => setArtworkPage((current) => Math.max(1, current - 1))}>{t('artworks.previous')}</Button>
                    <span className="text-xs text-muted">{t('artworks.page')} {(artworksQuery.data?.current_page ?? artworkPage).toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')}</span>
                    <Button variant="outline" size="sm" disabled={loading || !hasMoreArtworks} onClick={() => setArtworkPage((current) => current + 1)}>{t('artworks.next')}</Button>
                </nav>}
            </section>}
            {!initialCreate && <Dialog open={deleteDialogOpen} onOpenChange={(open) => {
                if (deleteArtworkMutation.isPending) return;
                setDeleteDialogOpen(open);
                if (!open) { setArtworkToDelete(null); setDeleteError(''); }
            }}>
                <DialogContent className="w-full max-w-md p-6 sm:p-7">
                    <div className="space-y-3">
                        <DialogTitle>{t('artworks.confirmDeleteArtwork')}</DialogTitle>
                        <DialogDescription>{t('artworks.deleteArtworkConfirmation', { title: artworkToDelete?.title ?? '' })}</DialogDescription>
                        {deleteError && <p role="alert" className="text-sm text-danger">{deleteError}</p>}
                    </div>
                    <div className="mt-6 flex flex-wrap justify-end gap-2">
                        <Button variant="outline" onClick={() => setDeleteDialogOpen(false)} disabled={deleteArtworkMutation.isPending}>{t('common.cancel')}</Button>
                        <Button variant="danger" onClick={confirmDeleteArtwork} loading={deleteArtworkMutation.isPending}>{t('artworks.deleteArtwork')}</Button>
                    </div>
                </DialogContent>
            </Dialog>}
            {!initialCreate && <Dialog open={editDialogOpen} onOpenChange={(open) => { setEditDialogOpen(open); if (!open) resetForm(); }}>
                <DialogContent className="flex h-[min(88dvh,48rem)] max-h-[min(88dvh,48rem)] w-full max-w-xl flex-col overflow-hidden p-0 md:max-w-4xl xl:max-w-5xl">
                    <div className="flex shrink-0 items-start justify-between gap-4 border-b border-divider-section bg-paper p-5 sm:px-7">
                        <div className="min-w-0"><DialogTitle>{t("artworks.editArtwork")}</DialogTitle><DialogDescription>{t("artworks.requiredFieldsAreMarkedWith")}</DialogDescription></div>
                        <Button type="button" variant="ghost" size="sm" onClick={resetForm} aria-label={t("artworks.closeEditDialog")} className="h-9 w-9 shrink-0 p-0"><X size={18} aria-hidden="true" /></Button>
                    </div>
                    <div className="relative min-h-0 flex-1 overflow-hidden">
                        <div ref={editDialogScrollRef} data-testid="artwork-edit-dialog-scroll" className="absolute inset-0 touch-pan-y overflow-x-hidden overflow-y-auto overscroll-y-contain px-5 py-5 sm:px-7 sm:py-6">{editorPanel(true)}</div>
                        <span data-testid="artwork-edit-dialog-fade-top" aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 z-30 h-8 bg-gradient-to-b from-paper via-paper/95 to-transparent transition-opacity duration-200 ${editDialogFades.start ? 'opacity-100' : 'opacity-0'}`} />
                        <span data-testid="artwork-edit-dialog-fade-bottom" aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 h-8 bg-gradient-to-t from-paper via-paper/75 to-transparent transition-opacity duration-200 ${editDialogFades.end ? 'opacity-100' : 'opacity-0'}`} />
                    </div>
                    <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-divider-section bg-paper p-4 sm:px-7">
                        {message && <p role="alert" className="min-w-0 flex-1 text-sm text-danger">{message}</p>}
                        <div className="ms-auto flex items-center gap-2"><Button variant="outline" onClick={resetForm}>{t('artworks.cancelEditing')}</Button><Button type="submit" form="artwork-edit-form" disabled={busy || Boolean(imageError)} loading={busy}>{t('artworks.saveAndResubmitForReview')}</Button></div>
                    </div>
                </DialogContent>
            </Dialog>}
            {cropDialogOpen && <Dialog open={cropDialogOpen} onOpenChange={(open) => { setCropDialogOpen(open); if (!open) { setCropSource(null); cropDragRef.current = null; } }}>
                <DialogContent className="w-full max-w-lg p-5 sm:p-6">
                    <div className="space-y-2"><DialogTitle>{t('artworks.cropArtworkImage')}</DialogTitle><DialogDescription>{t('artworks.cropArtworkImageHelp')}</DialogDescription></div>
                    {cropSource && <div className="mt-4 flex flex-col items-center gap-4">
                        <div ref={cropViewportRef} className="relative aspect-[3/4] w-full max-w-[20rem] touch-none cursor-grab overflow-hidden bg-neutral-950 active:cursor-grabbing"
                            onPointerDown={handleCropPointerDown} onPointerMove={handleCropPointerMove}
                            onPointerUp={() => { cropDragRef.current = null; }} onPointerCancel={() => { cropDragRef.current = null; }}>
                            <img ref={cropImageRef} src={cropSource.src} alt={t('artworks.cropArtworkImage')} draggable="false"
                                onLoad={(event) => setCropNaturalSize({ width: event.currentTarget.naturalWidth, height: event.currentTarget.naturalHeight })}
                                className="pointer-events-none absolute max-w-none select-none"
                                style={(() => { const geometry = getCropGeometry(); return geometry ? { width: geometry.renderedWidth, height: geometry.renderedHeight, left: geometry.left, top: geometry.top } : { width: '100%', height: '100%', objectFit: 'cover' }; })()} />
                            <div className="pointer-events-none absolute inset-0 border-2 border-white/90 shadow-[inset_0_0_0_1px_rgba(0,0,0,.35)]" />
                        </div>
                        <div className="w-full max-w-[20rem] space-y-2">
                            <div className="flex items-center justify-between gap-3"><label htmlFor="artwork-crop-zoom" className="text-sm font-semibold">{t('artworks.cropZoom')}</label><span className="text-xs tabular-nums text-muted">{cropZoom.toFixed(1)}×</span></div>
                            <input id="artwork-crop-zoom" type="range" min="1" max="3" step="0.05" value={cropZoom} onChange={(event) => setCropZoom(Number(event.target.value))} className="w-full accent-current" />
                            <p className="text-xs leading-5 text-muted">{t('artworks.cropDragAndZoomHint')}</p>
                        </div>
                    </div>}
                    <div className="mt-5 flex flex-wrap justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => { setCropZoom(1); setCropPan({ x: 0, y: 0 }); }}>{t('artworks.resetCrop')}</Button>
                        <Button type="button" variant="outline" onClick={() => { setCropDialogOpen(false); setCropSource(null); }}>{t('common.cancel')}</Button>
                        <Button type="button" onClick={applyMainImageCrop} disabled={!cropNaturalSize.width}>{t('artworks.applyCrop')}</Button>
                    </div>
                </DialogContent>
            </Dialog>}
            {!initialCreate && <Dialog open={successDialogOpen} autoCloseAfter={5000} onOpenChange={(open) => { setSuccessDialogOpen(open); if (!open) setSuccessInfo(null); }}>
                <DialogContent className="w-full max-w-md p-6 sm:p-8">
                    <div className="text-center" role="status" aria-live="polite">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-surface text-success">
                            <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="m5 12 4 4L19 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </div>
                        <p className="mt-5 text-xs font-extrabold tracking-[.14em] text-success">{successInfo?.kind === 'deleted' ? t('artworks.deletedSuccessfully') : t('artworks.submissionComplete')}</p>
                        <DialogTitle className="mt-3 text-2xl font-black">{successInfo?.kind === 'deleted' ? t('artworks.deletedSuccessfully') : t('artworks.artworkSubmittedSuccessfully')}</DialogTitle>
                        <DialogDescription className="mt-3 text-sm leading-7">{successInfo?.kind === 'deleted' ? successInfo.title : (successInfo?.message ?? t('artworks.submittedForReview'))}</DialogDescription>
                        {successInfo?.kind !== 'deleted' && <div className="mt-7 flex flex-wrap justify-center gap-3">
                            <Button onClick={() => { setSuccessDialogOpen(false); setSuccessInfo(null); navigate('/dashboard/artist/artworks/new'); }}>{t('artworks.registerNewArtwork')}</Button>
                            <Button variant="outline" onClick={() => { setSuccessDialogOpen(false); setSuccessInfo(null); }}>{t('artworks.viewMyArtworks')}</Button>
                        </div>}
                    </div>
                </DialogContent>
            </Dialog>}
        </Container>
    </div>;
}