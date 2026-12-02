import { useEffect, useState } from 'react';
import { useLanguage } from '../../../shared/i18n';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '../../../shared/api/httpClient';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../../shared/auth';
import { Button, ButtonLink, FormField, Heading, SelectField, Text, TextareaField, TextLink } from '../../../shared/ui';
import { cn } from '../../../lib/utils';

/** A comment or a reply: one component, `reply` only changes density and which actions exist. */
function CommentCard({ comment, user, onReply, onDelete, onReport, reply = false }) {
    const { t, locale } = useLanguage();
    const deleted = comment.is_deleted;
    const date = comment.created_at ? new Date(comment.created_at).toLocaleDateString(locale === 'fa' ? 'fa-IR' : 'en-US') : '';

    return (
        <article id={'comment-' + comment.id} aria-label={reply ? undefined : t('دیدگاه')} className={cn('min-w-0 border border-border', reply ? 'bg-surface-muted p-3 sm:p-4' : 'bg-paper p-4 sm:p-5')}>
            <header className="flex min-w-0 items-start justify-between gap-3">
                <div className="min-w-0">
                    <Text size={reply ? 'xs' : 'sm'} className="break-words font-bold">{comment.user?.name || t('کاربر')}</Text>
                    <Text as="time" size="xs" color="muted" className="mt-1 block">{date}</Text>
                </div>
                {user && comment.is_mine && !deleted && <Button variant="ghost" size="sm" onClick={() => onDelete(comment.id)} className="shrink-0 text-muted hover:text-danger">{t('حذف')}</Button>}
            </header>
            <Text size="sm" className="mt-3 whitespace-pre-wrap break-words leading-8">
                {deleted ? t(reply ? 'این پاسخ حذف شده است.' : 'این دیدگاه حذف شده است.') : comment.body}
            </Text>
            {!deleted && user && (!comment.is_mine || (!reply && comment.parent_id === null)) && (
                <div className="mt-3 flex flex-wrap items-center gap-x-2 border-t border-divider-group pt-2">
                    {!reply && comment.parent_id === null && <Button variant="ghost" size="sm" onClick={() => onReply(comment)} className="text-terracotta-strong">{t('پاسخ')}</Button>}
                    {!comment.is_mine && <Button variant="ghost" size="sm" onClick={() => onReport(comment)} className="text-muted">{t(reply ? 'گزارش پاسخ' : 'گزارش دیدگاه')}</Button>}
                </div>
            )}
            {comment.replies?.length > 0 && (
                <div role="group" aria-label={t('پاسخ‌های این دیدگاه')} className="mt-5 grid gap-3 border-s-2 border-terracotta/40 ps-3 sm:ps-5">
                    {comment.replies.map((item) => <CommentCard key={item.id} reply comment={item} user={user} onDelete={onDelete} onReport={onReport} />)}
                </div>
            )}
        </article>
    );
}

export default function ArtworkEngagement({ artwork, slug }) {
    const { t, locale } = useLanguage();
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const [page, setPage] = useState(1);
    const [draft, setDraft] = useState('');
    const [replyTo, setReplyTo] = useState(null);
    const [reportTarget, setReportTarget] = useState(null);
    const [reportReason, setReportReason] = useState('spam');
    const [reportMessage, setReportMessage] = useState('');
    const [shareMessage, setShareMessage] = useState('');
    const canInteract = ['buyer', 'artist'].includes(user?.role);
    const { hash, key: locationKey } = useLocation();
    const commentTargetIdFromHash = /^#comment-\d+$/.test(hash) ? hash.slice(9) : '';
    const [commentTargetId, setCommentTargetId] = useState(commentTargetIdFromHash);

    const commentsQuery = useQuery({
        queryKey: ['artwork-comments', slug, page, commentTargetId],
        queryFn: async ({ signal }) => {
            const targetQuery = page === 1 && commentTargetId ? '&comment_id=' + commentTargetId : '';
            const { data } = await axios.get('/api/v1/artworks/' + encodeURIComponent(slug) + '/comments?page=' + page + targetQuery, { signal });
            return data;
        },
        enabled: Boolean(slug),
    });

    useEffect(() => {
        setPage(1);
        setCommentTargetId(commentTargetIdFromHash);
    }, [slug, hash, locationKey, commentTargetIdFromHash]);

    useEffect(() => {
        if (!commentsQuery.isSuccess || !hash.startsWith('#comment-')) return;
        const target = document.getElementById(hash.slice(1));
        target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, [commentsQuery.data, commentsQuery.isSuccess, hash]);

    const refreshArtwork = () => queryClient.invalidateQueries({ queryKey: ['artwork', slug] });
    const refreshComments = () => queryClient.invalidateQueries({ queryKey: ['artwork-comments', slug] });

    const likeMutation = useMutation({
        mutationFn: () => artwork.liked_by_me
            ? axios.delete('/api/v1/artworks/' + encodeURIComponent(slug) + '/likes')
            : axios.post('/api/v1/artworks/' + encodeURIComponent(slug) + '/likes'),
        onSuccess: refreshArtwork,
    });
    const commentMutation = useMutation({
        mutationFn: () => axios.post('/api/v1/artworks/' + encodeURIComponent(slug) + '/comments', {
            body: draft.trim(),
            ...(replyTo ? { parent_id: replyTo.id } : {}),
        }),
        onSuccess: () => {
            setDraft('');
            setReplyTo(null);
            setPage(1);
            refreshComments();
            refreshArtwork();
        },
    });
    const deleteMutation = useMutation({
        mutationFn: (commentId) => axios.delete('/api/v1/artworks/' + encodeURIComponent(slug) + '/comments/' + commentId),
        onSuccess: () => {
            refreshComments();
            refreshArtwork();
        },
    });
    const reportMutation = useMutation({
        mutationFn: () => axios.post('/api/v1/artworks/' + encodeURIComponent(slug) + '/comments/' + reportTarget.id + '/reports', {
            reason: reportReason,
        }),
        onSuccess: () => {
            setReportTarget(null);
            setReportMessage(t("گزارش شما ثبت شد و برای بررسی ارسال شد."));
        },
    });

    const shareArtwork = async () => {
        const url = window.location.origin + '/artworks/' + encodeURIComponent(slug);
        setShareMessage('');
        try {
            if (typeof window.navigator.share === 'function') {
                await window.navigator.share({ title: artwork.title, url });
                setShareMessage(t("لینک اثر به اشتراک گذاشته شد."));
                return;
            }
            if (window.navigator.clipboard?.writeText) {
                await window.navigator.clipboard.writeText(url);
                setShareMessage(t("لینک اثر کپی شد."));
                return;
            }
            setShareMessage(t("امکان کپی خودکار وجود ندارد. نشانی اثر: ") + url);
        } catch (error) {
            if (error?.name === 'AbortError') return;
            try {
                if (window.navigator.clipboard?.writeText) {
                    await window.navigator.clipboard.writeText(url);
                    setShareMessage(t("اشتراک‌گذاری مستقیم در دسترس نبود؛ لینک اثر کپی شد."));
                    return;
                }
            } catch {
                // Fall through to the accessible manual-copy message.
            }
            setShareMessage(t("اشتراک‌گذاری انجام نشد. نشانی اثر: ") + url);
        }
    };

    const comments = commentsQuery.data?.data ?? [];
    const pagination = commentsQuery.data ?? {};
    const currentPage = pagination.current_page ?? page;

    const numberLocale = locale === 'fa' ? 'fa-IR' : 'en-US';
    const loginState = { from: { pathname: '/artworks/' + slug } };

    return (
        <section className="mt-12 border-t border-border pt-8" aria-labelledby="artwork-engagement-title">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="grid gap-1">
                    <Heading id="artwork-engagement-title" size="lg">{t('گفت‌وگو درباره اثر')}</Heading>
                    <Text size="xs" color="muted">{t('تعامل با اثر هنری و گفت‌وگوی محترمانه با جامعه رادمن')}</Text>
                </div>
                <Button variant="outline" onClick={shareArtwork}>{t('اشتراک‌گذاری اثر')}</Button>
            </div>
            {shareMessage && <Text role="status" size="xs" color="muted" className="mt-3 break-words">{shareMessage}</Text>}

            <div className="mt-5 flex flex-wrap items-center gap-3">
                {canInteract ? (
                    <Button variant="outline" disabled={likeMutation.isPending} onClick={() => likeMutation.mutate()} aria-pressed={Boolean(artwork.liked_by_me)}>
                        <span aria-hidden="true">{artwork.liked_by_me ? '♥' : '♡'}</span>
                        {artwork.liked_by_me ? t('پسندیده‌اید') : t('پسندیدن')}
                    </Button>
                ) : (
                    <ButtonLink variant="outline" to="/login" state={loginState}>{t('برای پسندیدن وارد شوید')}</ButtonLink>
                )}
                <Text as="span" size="sm" color="muted">{Number(artwork.likes_count || 0).toLocaleString(numberLocale)} {t('پسند')}</Text>
                <Text as="span" size="sm" color="muted">{Number(artwork.comments_count || 0).toLocaleString(numberLocale)} {locale === 'en' ? 'comments' : 'دیدگاه'}</Text>
                {likeMutation.isError && <Text as="span" role="alert" size="xs" color="danger">{t('ثبت پسند انجام نشد.')}</Text>}
            </div>

            {canInteract ? (
                <form onSubmit={(event) => { event.preventDefault(); if (draft.trim() && !commentMutation.isPending) commentMutation.mutate(); }} className="mt-6 grid gap-2">
                    {replyTo && (
                        <div className="flex items-center justify-between">
                            <Text as="span" size="xs" color="muted">{t('در پاسخ به')} {replyTo.user?.name || t('کاربر')}</Text>
                            <Button variant="ghost" size="sm" onClick={() => setReplyTo(null)}>{t('لغو پاسخ')}</Button>
                        </div>
                    )}
                    <FormField id="artwork-comment-body" label={replyTo ? t('پاسخ شما') : t('دیدگاه شما')}>
                        <TextareaField value={draft} onChange={(event) => setDraft(event.target.value)} rows={3} maxLength={2000} required placeholder={t('دیدگاه خود را بنویسید...')} />
                    </FormField>
                    <div className="flex items-center justify-between gap-3">
                        <Text as="span" size="xs" color="muted">{draft.length.toLocaleString(numberLocale)} / {(2000).toLocaleString(numberLocale)}</Text>
                        <Button type="submit" variant="contrast" disabled={!draft.trim()} loading={commentMutation.isPending}>{commentMutation.isPending ? t('در حال ثبت...') : t('ثبت دیدگاه')}</Button>
                    </div>
                    {commentMutation.isError && <Text role="alert" size="xs" color="danger">{t('ثبت دیدگاه انجام نشد. متن را بررسی و دوباره تلاش کنید.')}</Text>}
                </form>
            ) : (
                <Text size="sm" color="muted" className="mt-6">
                    <TextLink to="/login" state={loginState} className="min-h-0 underline">{t('وارد شوید')}</TextLink>{t(' تا دیدگاه بنویسید یا پاسخ دهید.')}
                </Text>
            )}

            {reportMessage && <Text role="status" size="xs" color="muted" className="mt-4">{reportMessage}</Text>}
            {reportTarget && (
                <form onSubmit={(event) => { event.preventDefault(); setReportMessage(''); reportMutation.mutate(); }} className="mt-4 grid gap-3 border border-border p-4">
                    <Heading as="p" size="sm">{t('گزارش دیدگاه')}</Heading>
                    <FormField id="artwork-report-reason" label={t('دلیل گزارش')}>
                        <SelectField value={reportReason} onChange={(event) => setReportReason(event.target.value)}>
                            <option value="spam">{t('هرزنامه')}</option>
                            <option value="harassment">{t('آزار یا توهین')}</option>
                            <option value="copyright">{t('نقض حقوق اثر')}</option>
                            <option value="other">{t('سایر')}</option>
                        </SelectField>
                    </FormField>
                    <div className="flex gap-3">
                        <Button type="submit" variant="contrast" size="sm" loading={reportMutation.isPending}>{t('ارسال گزارش')}</Button>
                        <Button variant="ghost" size="sm" onClick={() => setReportTarget(null)}>{t('انصراف')}</Button>
                    </div>
                    {reportMutation.isError && <Text role="alert" size="xs" color="danger">{t('ارسال گزارش انجام نشد.')}</Text>}
                </form>
            )}

            {deleteMutation.isError && <Text role="alert" size="xs" color="danger" className="mt-3">{t('حذف دیدگاه انجام نشد. دوباره تلاش کنید.')}</Text>}
            <div className="mt-7 grid gap-3">
                {commentsQuery.isPending && <Text size="sm" color="muted" className="py-6">{t('در حال دریافت دیدگاه‌ها...')}</Text>}
                {commentsQuery.isError && (
                    <Text role="alert" size="sm" color="danger" className="py-6">
                        {t('دریافت دیدگاه‌ها انجام نشد.')} <Button variant="ghost" size="sm" onClick={() => commentsQuery.refetch()} className="inline underline">{t('تلاش دوباره')}</Button>
                    </Text>
                )}
                {!commentsQuery.isPending && !commentsQuery.isError && comments.length === 0 && <Text size="sm" color="muted" className="py-6">{t('هنوز دیدگاهی ثبت نشده است.')}</Text>}
                {comments.map((comment) => (
                    <CommentCard key={comment.id} comment={comment} user={canInteract ? user : null} onReply={setReplyTo} onDelete={(id) => deleteMutation.mutate(id)} onReport={setReportTarget} />
                ))}
            </div>
            {pagination.last_page > 1 && (
                <nav aria-label={t('صفحه‌بندی دیدگاه‌ها')} className="mt-5 flex items-center justify-between gap-3">
                    <Button variant="outline" size="sm" disabled={currentPage <= 1 || commentsQuery.isFetching} onClick={() => { setCommentTargetId(''); setPage(currentPage - 1); }}>{t('دیدگاه‌های قبلی')}</Button>
                    <Text as="span" size="xs" color="muted">{Number(currentPage).toLocaleString(numberLocale)} {t('از')} {Number(pagination.last_page).toLocaleString(numberLocale)}</Text>
                    <Button variant="outline" size="sm" disabled={currentPage >= pagination.last_page || commentsQuery.isFetching} onClick={() => { setCommentTargetId(''); setPage(currentPage + 1); }}>{t('دیدگاه‌های بعدی')}</Button>
                </nav>
            )}
        </section>
    );
}
