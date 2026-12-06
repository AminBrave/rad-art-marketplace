import { useEffect, useState } from 'react';
import { useLanguage } from '../../../shared/i18n';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '../../../shared/api/httpClient';
import { useAuth } from '../../../shared/auth';
import { EmptyState, ErrorState, Badge, Button, FormField, Heading, TextInput, TextareaField, SuccessState, Checkbox, AlertDialog, AlertDialogTrigger, AlertDialogCancel, AlertDialogAction, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, SectionHeader, Text, WorkspacePage } from '../../../shared/ui';
import { AdminEditorialSkeleton } from '../components/skeletons';
import { localizedValue } from '../../../utils/localizedContent';

const ltrInput = { dir: 'ltr', className: 'text-start' };

/** One saved collection: title, state, position and its actions. */
function CollectionRow({ collection, index, total, busy, actionError, confirmingUnpublish, onConfirmUnpublishChange, onMove, onEdit, onPublish }) {
    const { t, locale } = useLanguage();
    const published = collection.status === 'published';
    return (
        <article className="border-t border-border py-5 first:border-t-0 sm:px-1">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="grid min-w-0 gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                        <Heading as="h3" size="md">{localizedValue(collection, 'title', locale)}</Heading>
                        <Badge variant={published ? 'success' : 'neutral'}>{t(published ? 'منتشرشده' : 'پیش‌نویس')}</Badge>
                    </div>
                    <Text size="xs" color="muted">{(collection.artworks_count ?? 0).toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')} {t('اثر در مجموعه')}</Text>
                    <Text dir="ltr" size="xs" color="muted" className="break-all text-start">{collection.slug}</Text>
                </div>
                <Text as="span" size="xs" color="muted" className="font-bold">{t('جایگاه')} {index + 1}</Text>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-border/70 pt-4">
                <Button size="sm" variant="outline" disabled={busy || index === 0} onClick={() => onMove(index, -1)}>{t('انتقال به بالا')}</Button>
                <Button size="sm" variant="outline" disabled={busy || index === total - 1} onClick={() => onMove(index, 1)}>{t('انتقال به پایین')}</Button>
                <Button size="sm" variant="outline" disabled={busy} onClick={() => onEdit(collection)}>{t('ویرایش مجموعه')}</Button>
                {published ? (
                    <AlertDialog open={confirmingUnpublish} onOpenChange={onConfirmUnpublishChange}>
                        <AlertDialogTrigger asChild>
                            <Button size="sm" variant="danger" disabled={busy}>{t('توقف انتشار')}</Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogTitle>{t('توقف انتشار این مجموعه را تأیید می‌کنید؟')}</AlertDialogTitle>
                            <AlertDialogDescription>{t('این مجموعه از صفحه عمومی مجموعه‌های منتخب خارج می‌شود؛ محتوای آن حذف نخواهد شد.')}</AlertDialogDescription>
                            {actionError && <Text role="alert" size="sm" color="danger" className="mt-3 leading-6">{t(actionError)}</Text>}
                            <div className="mt-5 flex flex-wrap justify-end gap-2">
                                <AlertDialogCancel asChild>
                                    <Button size="sm" variant="ghost" disabled={busy}>{t('انصراف')}</Button>
                                </AlertDialogCancel>
                                <AlertDialogAction asChild>
                                    <Button size="sm" variant="danger" disabled={busy} onClick={(event) => { event.preventDefault(); onPublish(collection, false); }}>{t('تأیید توقف انتشار')}</Button>
                                </AlertDialogAction>
                            </div>
                        </AlertDialogContent>
                    </AlertDialog>
                ) : (
                    <Button size="sm" onClick={() => onPublish(collection, true)} disabled={busy}>{t('انتشار مجموعه')}</Button>
                )}
            </div>
        </article>
    );
}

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
        if (!title.trim()) { setActionError(t('عنوان مجموعه الزامی است.')); return; }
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
    return (
        <WorkspacePage className="space-y-8" eyebrow={t("سردبیری راد آرت")} title={t("مجموعه‌ها و هنرمندان منتخب")} description={t("فقط آثار تأییدشده و پروفایل‌های عمومی در خروجی عمومی نمایش داده می‌شوند. تغییرات انتشار ثبت رویداد می‌شوند.")}>
            {message && <SuccessState title={message} />}
            {error && <ErrorState title={t("عملیات انجام نشد")} description={t(error)} onRetry={load} />}
            {loading ? <AdminEditorialSkeleton /> : (
                <>
                    <section className="grid gap-5 border-y border-border py-6 sm:py-8">
                        <SectionHeader title={t(editing ? 'ویرایش مجموعه' : 'ایجاد مجموعه تازه')} className="border-0 pb-0" />
                        <FormField label={t("عنوان مجموعه")}><TextInput value={title} maxLength={160} onChange={(e) => setTitle(e.target.value)} /></FormField>
                        <FormField label={t("عنوان مجموعه به انگلیسی")}><TextInput value={titleEn} maxLength={160} {...ltrInput} onChange={(e) => setTitleEn(e.target.value)} /></FormField>
                        <FormField label={t("مقدمه سردبیر")} hint={t("اختیاری؛ حداکثر ۲۰۰۰ نویسه.")}><TextareaField value={intro} onChange={(e) => setIntro(e.target.value)} rows={4} maxLength={2000} /></FormField>
                        <FormField label={t("مقدمه سردبیر به انگلیسی")}><TextareaField value={introEn} onChange={(e) => setIntroEn(e.target.value)} rows={4} maxLength={2000} {...ltrInput} /></FormField>
                        <div className="grid gap-2">
                            <Text size="sm" className="font-bold">{t("آثار مجموعه (حداکثر ۳۰ اثر)")}</Text>
                            <div className="grid max-h-72 gap-2 overflow-y-auto border border-border p-3">
                                {options.artworks.map((work) => (
                                    <Checkbox key={work.id} checked={artworkIds.includes(work.id)} disabled={!artworkIds.includes(work.id) && artworkIds.length >= 30} onChange={(e) => setArtworkIds((current) => e.target.checked ? [...current, work.id] : current.filter((id) => id !== work.id))} className="flex w-full items-start gap-3 py-1 text-sm">
                                        <span>{locale === 'en' ? (work.title_en || work.title) : work.title}<Text as="span" size="xs" color="muted" className="block">{locale === 'en' ? (work.artist_en || work.artist) : work.artist}</Text></span>
                                    </Checkbox>
                                ))}
                            </div>
                            <Text size="xs" color="muted">{t('ترتیب انتخاب، ترتیب نمایش آثار در مجموعه خواهد بود.')}</Text>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Button onClick={() => saveCollection(false)} loading={busy}>{t(editing ? 'ذخیره تغییرات' : 'ذخیره پیش‌نویس')}</Button>
                            {!editing && <Button variant="outline" disabled={busy} onClick={() => saveCollection(true)}>{t('ذخیره و انتشار')}</Button>}
                            {editing && <Button variant="outline" disabled={busy} onClick={reset}>{t('لغو ویرایش')}</Button>}
                        </div>
                    </section>

                    <section className="grid gap-4">
                        <SectionHeader title={t("مجموعه‌های ثبت‌شده")} actions={<><Button variant="outline" size="sm" onClick={saveCollectionOrder} disabled={busy || collections.length < 2}>{t('ذخیره ترتیب')}</Button><Button variant="outline" size="sm" onClick={load} loading={loading}>{t('به‌روزرسانی')}</Button></>} />
                        {collections.length ? (
                            <div className="grid gap-3">
                                {collections.map((collection, index) => (
                                    <CollectionRow
                                        key={collection.id}
                                        collection={collection}
                                        index={index}
                                        total={collections.length}
                                        busy={busy}
                                        actionError={actionError}
                                        confirmingUnpublish={confirmUnpublishId === collection.id}
                                        onConfirmUnpublishChange={(open) => { if (!open && busy) return; setConfirmUnpublishId(open ? collection.id : null); if (open) setActionError(''); }}
                                        onMove={moveCollection}
                                        onEdit={edit}
                                        onPublish={publish}
                                    />
                                ))}
                            </div>
                        ) : <EmptyState title={t("مجموعه‌ای ثبت نشده است")} />}
                    </section>

                    <section className="grid gap-5 border-y border-border py-6 sm:py-8">
                        <SectionHeader title={t("هنرمندان منتخب")} description={t('انتخاب‌ها به ترتیب انتخاب شما در صفحه اصلی نمایش داده می‌شوند. بازه انتشار از طریق API قابل تنظیم است.')} className="border-0 pb-0" />
                        <div className="grid gap-3 sm:grid-cols-2">
                            {options.artists.map((artist) => {
                                const artistName = locale === 'en' ? (artist.display_name_en || artist.display_name) : artist.display_name;
                                const selected = featuredIds.includes(artist.id);
                                return (
                                    <div key={artist.id} className="border-t border-border py-3 first:border-t-0">
                                        <Checkbox checked={selected} onChange={(e) => setFeaturedIds((current) => e.target.checked ? [...current, artist.id] : current.filter((id) => id !== artist.id))} className="flex min-h-11 items-center gap-3 text-sm">{artistName}</Checkbox>
                                        {selected && (
                                            <>
                                                <FormField label={t('معرفی کوتاه ') + artistName} className="mt-3">
                                                    <TextInput placeholder={t('معرفی کوتاه سردبیر')} value={featuredIntros[artist.id] || ''} maxLength={500} onChange={(e) => setFeaturedIntros((current) => ({ ...current, [artist.id]: e.target.value }))} />
                                                </FormField>
                                                <FormField label={t("معرفی کوتاه هنرمند به انگلیسی")} className="mt-3">
                                                    <TextInput {...ltrInput} value={featuredIntrosEn[artist.id] || ''} maxLength={500} onChange={(e) => setFeaturedIntrosEn((current) => ({ ...current, [artist.id]: e.target.value }))} />
                                                </FormField>
                                            </>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                        <Button onClick={saveFeatured} loading={busy} className="w-fit">{t('ذخیره هنرمندان منتخب')}</Button>
                    </section>
                </>
            )}
        </WorkspacePage>
    );
}
