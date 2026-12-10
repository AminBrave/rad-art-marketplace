import { useEffect, useState } from 'react';
import { useLanguage } from '../../../shared/i18n';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '../../../shared/api/httpClient';
import { useAuth } from '../../../shared/auth';
import { EmptyState, ErrorState, Button, FormField, TextInput, TextareaField, SuccessState, Checkbox, AlertDialog, AlertDialogTrigger, AlertDialogCancel, AlertDialogAction, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, PageHeader, SectionHeader, Container } from '../../../shared/ui';
import { AdminEditorialSkeleton } from '../components/skeletons';
import { localizedValue } from '../../../utils/localizedContent';

export function AdminEditorialPage() {
    const { t, locale } = useLanguage();
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const editorialKey = ['admin', 'editorial', user?.id];
    const editorialQuery = useQuery({
        queryKey: editorialKey,
        queryFn: async ({ signal }) => {
            const [optionsResponse, collectionsResponse, featuredResponse] = await Promise.all([
                axios.get('/api/v1/admin/editorial/options', { signal }),
                axios.get('/api/v1/admin/editorial/collections', { signal }),
                axios.get('/api/v1/admin/editorial/featured-artists', { signal }),
            ]);
            return {
                options: optionsResponse.data.data ?? { artworks: [], artists: [] },
                collections: collectionsResponse.data.data ?? [],
                featuredArtists: featuredResponse.data.data ?? [],
            };
        },
        enabled: user?.role === 'admin' && Boolean(user?.id),
    });
    const options = editorialQuery.data?.options ?? { artworks: [], artists: [] };
    const [collectionOrder, setCollectionOrder] = useState([]);
    const [editing, setEditing] = useState(null);
    const [title, setTitle] = useState(''), [titleEn, setTitleEn] = useState(''), [intro, setIntro] = useState(''), [introEn, setIntroEn] = useState(''), [artworkIds, setArtworkIds] = useState([]);
    const [featuredIds, setFeaturedIds] = useState([]), [featuredIntros, setFeaturedIntros] = useState({}), [featuredIntrosEn, setFeaturedIntrosEn] = useState({});
    const [confirmUnpublishId, setConfirmUnpublishId] = useState(null);
    const [actionError, setActionError] = useState(''), [message, setMessage] = useState('');
    const loading = editorialQuery.isPending;
    const error = actionError || (editorialQuery.isError
        ? (t(editorialQuery.error.response?.data?.message || 'دریافت اطلاعات مدیریت محتوای منتخب انجام نشد.'))
        : '');
    const load = () => { setActionError(''); return editorialQuery.refetch(); };
    const saveCollectionMutation = useMutation({
        mutationKey: ['admin', 'editorial', 'save-collection', user?.id],
        mutationFn: ({ editing, payload, publish }) => editing
            ? axios.patch('/api/v1/admin/editorial/collections/' + editing, payload)
            : axios.post('/api/v1/admin/editorial/collections', { ...payload, publish }),
    });
    const publishCollectionMutation = useMutation({
        mutationKey: ['admin', 'editorial', 'publish-collection', user?.id],
        mutationFn: ({ collection, next }) => axios.patch('/api/v1/admin/editorial/collections/' + collection.id + '/publication', { publish: next }),
    });
    const saveCollectionOrderMutation = useMutation({
        mutationKey: ['admin', 'editorial', 'collection-order', user?.id],
        mutationFn: (collectionIds) => axios.put('/api/v1/admin/editorial/collections/order', { collection_ids: collectionIds }),
    });
    const saveFeaturedMutation = useMutation({
        mutationKey: ['admin', 'editorial', 'featured-artists', user?.id],
        mutationFn: (selections) => axios.put('/api/v1/admin/editorial/featured-artists', { selections }),
    });
    const busy = saveCollectionMutation.isPending
        || publishCollectionMutation.isPending
        || saveCollectionOrderMutation.isPending
        || saveFeaturedMutation.isPending;
    const refreshEditorialQueries = () => Promise.all([
        queryClient.invalidateQueries({ queryKey: editorialKey }),
        queryClient.invalidateQueries({ queryKey: ['collections'] }),
        queryClient.invalidateQueries({ queryKey: ['collection'] }),
        queryClient.invalidateQueries({ queryKey: ['home', 'collections'] }),
        queryClient.invalidateQueries({ queryKey: ['home', 'featured-artists'] }),
    ]);
    const sourceCollections = editorialQuery.data?.collections ?? [];
    const collections = collectionOrder.length
        ? collectionOrder.map((id) => sourceCollections.find((item) => item.id === id)).filter(Boolean)
        : sourceCollections;

    useEffect(() => {
        if (!editorialQuery.data) return;
        setCollectionOrder(editorialQuery.data.collections.map((item) => item.id));
        setFeaturedIds(editorialQuery.data.featuredArtists.filter((item) => item.is_published).map((item) => item.artist_profile_id));
        setFeaturedIntros(Object.fromEntries(editorialQuery.data.featuredArtists.map((item) => [item.artist_profile_id, item.editorial_intro || ''])));
        setFeaturedIntrosEn(Object.fromEntries(editorialQuery.data.featuredArtists.map((item) => [item.artist_profile_id, item.editorial_intro_en || ''])));
    }, [editorialQuery.data]);

    const reset = () => { setEditing(null); setTitle(''); setTitleEn(''); setIntro(''); setIntroEn(''); setArtworkIds([]); };
    const edit = (collection) => { setEditing(collection.id); setTitle(collection.title); setTitleEn(collection.title_en || ''); setIntro(collection.intro || ''); setIntroEn(collection.intro_en || ''); setArtworkIds(collection.artwork_ids || []); };
    const saveCollection = async (publish = false) => {
        if (!title.trim()) { setActionError(t('admin.collection-title-is-required')); return; }
        setActionError(''); setMessage('');
        try {
            const payload = { title, title_en: titleEn, intro, intro_en: introEn, artwork_ids: artworkIds };
            const response = await saveCollectionMutation.mutateAsync({ editing, payload, publish });
            setMessage(t(response.data.message || 'مجموعه ذخیره شد.')); reset(); await refreshEditorialQueries();
        } catch (e) { setActionError(t(e.response?.data?.message || e.response?.data?.errors?.title?.[0] || 'ذخیره مجموعه انجام نشد.')); }
    };
    const publish = async (collection, next) => {
        setActionError(''); setMessage('');
        try {
            const { data } = await publishCollectionMutation.mutateAsync({ collection, next });
            setMessage(t(data.message)); setConfirmUnpublishId(null); await refreshEditorialQueries();
        } catch (e) { setActionError(t(e.response?.data?.message || 'تغییر وضعیت انتشار انجام نشد.')); }
    };
    const moveCollection = (index, delta) => {
        const next = [...collections]; const target = index + delta;
        if (target < 0 || target >= next.length) return;
        [next[index], next[target]] = [next[target], next[index]]; setCollectionOrder(next.map((item) => item.id));
    };
    const saveCollectionOrder = async () => {
        setActionError(''); setMessage('');
        try { const { data } = await saveCollectionOrderMutation.mutateAsync(collections.map((item) => item.id)); setMessage(t(data.message)); await refreshEditorialQueries(); }
        catch (e) { setActionError(t(e.response?.data?.message || 'ثبت ترتیب مجموعه‌ها انجام نشد.')); }
    };
    const saveFeatured = async () => {
        setActionError(''); setMessage('');
        try {
            const selections = featuredIds.map((id) => ({ artist_profile_id: id, editorial_intro: featuredIntros[id] || '', editorial_intro_en: featuredIntrosEn[id] || '' }));
            const { data } = await saveFeaturedMutation.mutateAsync(selections);
            setMessage(t(data.message)); await refreshEditorialQueries();
        } catch (e) { setActionError(t(e.response?.data?.message || 'ذخیره انتخاب هنرمندان انجام نشد.')); }
    };
    return <div className="w-full">
        <PageHeader title={t("admin.featured-collections-and-artists")} description={t("admin.only-approved-artworks-and-public-profiles-appear-publi")} />
        <Container as="section" width="wide" className="space-y-8">
        {message && <SuccessState title={message} />}{error && <ErrorState title={t("admin.action-failed")} description={t(error)} onRetry={load} />}
        {loading ? <AdminEditorialSkeleton /> : <>
            <section className="space-y-5 border-y border-border bg-transparent py-6 sm:py-8">
                <SectionHeader title={t(editing ? 'ویرایش مجموعه' : 'ایجاد مجموعه تازه')} className="border-0 pb-0" />
                <FormField label={t("admin.collection-title")}><TextInput value={title} maxLength={160} onChange={(e) => setTitle(e.target.value)} /></FormField>
                <FormField label={t("admin.collection-title-english")}><TextInput value={titleEn} maxLength={160} dir="ltr" className="text-start" onChange={(e) => setTitleEn(e.target.value)} /></FormField>
                <FormField label={t("admin.editor-s-introduction")} hint={t("admin.optional-maximum-2-000-characters")}><TextareaField value={intro} onChange={(e) => setIntro(e.target.value)} rows={4} maxLength={2000} /></FormField>
                <FormField label={t("admin.editorial-introduction-english")}><TextareaField value={introEn} onChange={(e) => setIntroEn(e.target.value)} rows={4} maxLength={2000} dir="ltr" className="text-start" /></FormField>
                <div><p className="mb-2 text-sm font-bold">{t("admin.collection-artworks-up-to-30")}</p><div className="max-h-72 space-y-2 overflow-y-auto border border-border p-3">{options.artworks.map((work) => <Checkbox key={work.id} checked={artworkIds.includes(work.id)} disabled={!artworkIds.includes(work.id) && artworkIds.length >= 30} onChange={(e) => setArtworkIds((current) => e.target.checked ? [...current, work.id] : current.filter((id) => id !== work.id))} className="flex w-full items-start gap-3 py-1 text-sm"><span>{locale === 'en' ? (work.title_en || work.title) : work.title}<span className="block text-xs text-muted">{locale === 'en' ? (work.artist_en || work.artist) : work.artist}</span></span></Checkbox>)}</div><p className="mt-2 text-xs text-muted">{t('admin.the-selection-order-determines-the-artwork-order-in-the')}</p></div>
                <div className="flex flex-wrap gap-2"><Button onClick={() => saveCollection(false)} loading={busy}>{t(editing ? 'ذخیره تغییرات' : 'ذخیره پیش‌نویس')}</Button>{!editing && <Button variant="outline" disabled={busy} onClick={() => saveCollection(true)}>{t('admin.save-and-publish')}</Button>}{editing && <Button variant="outline" disabled={busy} onClick={reset}>{t('admin.cancel-editing')}</Button>}</div>
            </section>
            <section className="space-y-4"><SectionHeader title={t("admin.saved-collections")} actions={<><Button variant="outline" size="sm" onClick={saveCollectionOrder} disabled={busy || collections.length < 2}>{t('admin.save-order')}</Button><Button variant="outline" size="sm" onClick={load} loading={loading}>{t('admin.refresh')}</Button></>} />
                {collections.length ? <div className="grid gap-3">{collections.map((collection, index) => <article key={collection.id} className="border-t border-border bg-transparent py-5 first:border-t-0 sm:px-1">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h3 className="font-black">{localizedValue(collection, 'title', locale)}</h3><span className={collection.status === 'published' ? 'bg-[color:color-mix(in_srgb,var(--color-olive)_10%,transparent)] px-2 py-1 text-[10px] font-bold text-olive' : 'bg-surface-muted px-2 py-1 text-[10px] font-bold text-muted'}>{t(collection.status === 'published' ? 'منتشرشده' : 'پیش‌نویس')}</span></div><p className="mt-2 text-xs text-muted">{(collection.artworks_count ?? 0).toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')} {t('admin.artworks-in-this-collection')}</p><p dir="ltr" className="mt-1 break-all text-start text-[11px] text-muted">{collection.slug}</p></div>
                        <span className="text-xs font-bold text-muted">{t('admin.position')} {index + 1}</span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-border/70 pt-4">
                        <Button size="sm" variant="outline" disabled={busy || index === 0} onClick={() => moveCollection(index, -1)}>{t('admin.move-up')}</Button>
                        <Button size="sm" variant="outline" disabled={busy || index === collections.length - 1} onClick={() => moveCollection(index, 1)}>{t('admin.move-down')}</Button>
                        <Button size="sm" variant="outline" disabled={busy} onClick={() => edit(collection)}>{t("admin.edit-collection")}</Button>
                        {collection.status === 'published' ? (
                            <AlertDialog
                                open={confirmUnpublishId === collection.id}
                                onOpenChange={(open) => { if (!open && busy) return; setConfirmUnpublishId(open ? collection.id : null); if (open) setActionError(''); }}
                            >
                                <AlertDialogTrigger asChild>
                                    <Button size="sm" variant="danger" disabled={busy}>{t('admin.unpublish')}</Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogTitle>{t('admin.confirm-unpublishing-this-collection')}</AlertDialogTitle>
                                    <AlertDialogDescription>{t('admin.this-collection-will-be-removed-from-the-public-feature')}</AlertDialogDescription>
                                    {actionError && <p role="alert" className="mt-3 text-sm leading-6 text-danger">{t(actionError)}</p>}
                                    <div className="mt-5 flex flex-wrap justify-end gap-2">
                                        <AlertDialogCancel asChild>
                                            <Button size="sm" variant="ghost" disabled={busy}>{t('admin.cancel')}</Button>
                                        </AlertDialogCancel>
                                        <AlertDialogAction asChild>
                                            <Button size="sm" variant="danger" disabled={busy} onClick={(event) => { event.preventDefault(); publish(collection, false); }}>{t('admin.confirm-unpublishing')}</Button>
                                        </AlertDialogAction>
                                    </div>
                                </AlertDialogContent>
                            </AlertDialog>
                        ) : (
                            <Button size="sm" variant="primary" disabled={busy} onClick={() => publish(collection, true)}>{t("admin.publish-collection")}</Button>
                        )}
                    </div>
                </article>)}</div> : <EmptyState title="admin.noCollectionsYet" />}</section>
            <section className="space-y-5 border-y border-border bg-transparent py-6 sm:py-8">
                <SectionHeader title={t("admin.featured-artists")} description={t('admin.selections-appear-on-the-homepage-in-the-order-you-choo')} className="border-0 pb-0" />
                <div className="grid gap-3 sm:grid-cols-2">
                    {options.artists.map((artist) => {
                        const artistName = locale === 'en' ? (artist.display_name_en || artist.display_name) : artist.display_name;
                        return (
                            <div key={artist.id} className="border-t border-border py-3 first:border-t-0">
                                <Checkbox checked={featuredIds.includes(artist.id)} onChange={(e) => setFeaturedIds((current) => e.target.checked ? [...current, artist.id] : current.filter((id) => id !== artist.id))} className="flex min-h-11 items-center gap-3 text-sm">{artistName}</Checkbox>
                                {featuredIds.includes(artist.id) && (
                                    <>
                                        <FormField label={t('admin.short-introduction') + artistName} className="mt-3">
                                            <TextInput placeholder={t('admin.short-editorial-introduction')} value={featuredIntros[artist.id] || ''} maxLength={500} onChange={(e) => setFeaturedIntros((current) => ({ ...current, [artist.id]: e.target.value }))} />
                                        </FormField>
                                        <FormField label={t("admin.featured-artist-introduction-english")} className="mt-3">
                                            <TextInput dir="ltr" className="text-start" value={featuredIntrosEn[artist.id] || ''} maxLength={500} onChange={(e) => setFeaturedIntrosEn((current) => ({ ...current, [artist.id]: e.target.value }))} />
                                        </FormField>
                                    </>
                                )}
                            </div>
                        );
                    })}
                </div>
                <Button onClick={saveFeatured} loading={busy}>{t('admin.save-featured-artists')}</Button>
            </section>
        </>}
        </Container>
    </div>;
}
