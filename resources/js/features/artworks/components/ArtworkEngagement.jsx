import { useEffect, useState } from 'react';
import { useLanguage } from '../../../shared/i18n';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '../../../shared/api/httpClient';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../../shared/auth';
import { Button, TextareaField, SelectField } from '../../../shared/ui';

function CommentItem({ comment, user, onReply, onDelete, onReport }) {
    const { t, locale } = useLanguage();
    const canDelete = user && comment.is_mine && !comment.is_deleted;

    return (
        <article id={'comment-' + comment.id} className="min-w-0 border border-border bg-paper p-4 sm:p-5" aria-label={t("artworks.comment")}>
            <header className="flex min-w-0 items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="break-words text-sm font-bold text-ink">{comment.user?.name || t("artworks.user")}</p>
                    <time className="mt-1 block text-xs text-muted">{comment.created_at ? new Date(comment.created_at).toLocaleDateString(locale === 'fa' ? 'fa-IR' : 'en-US') : ''}</time>
                </div>
                {canDelete && <Button variant="ghost" type="button" onClick={() => onDelete(comment.id)} className="shrink-0 text-xs text-muted underline hover:text-danger">{t("artworks.delete")}</Button>}
            </header>
            <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-8 text-ink">{comment.is_deleted ? t("artworks.this-comment-was-deleted") : comment.body}</p>
            {!comment.is_deleted && user && (
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-divider-group pt-3">
                    {comment.parent_id === null && <Button variant="ghost" type="button" onClick={() => onReply(comment)} className="text-xs font-semibold text-terracotta-strong underline">{t("artworks.reply")}</Button>}
                    {!comment.is_mine && <Button variant="ghost" type="button" onClick={() => onReport(comment)} className="text-xs text-muted underline">{t("artworks.report-comment")}</Button>}
                </div>
            )}
            {comment.replies?.length > 0 && (
                <div role="group" aria-label={t("artworks.replies-to-this-comment")} className="mt-5 space-y-3 border-s-2 border-terracotta/40 ps-3 sm:ps-5">
                    {comment.replies.map((reply) => (
                        <article id={'comment-' + reply.id} key={reply.id} className="min-w-0 border border-border bg-surface-muted p-3 sm:p-4">
                            <header className="flex min-w-0 items-start justify-between gap-3">
                                <div className="min-w-0">
                                    <p className="break-words text-xs font-bold text-ink">{reply.user?.name || t("artworks.user")}</p>
                                    <time className="mt-1 block text-[11px] text-muted">{reply.created_at ? new Date(reply.created_at).toLocaleDateString(locale === 'fa' ? 'fa-IR' : 'en-US') : ''}</time>
                                </div>
                                {user && reply.is_mine && !reply.is_deleted && <Button variant="ghost" type="button" onClick={() => onDelete(reply.id)} className="shrink-0 text-xs text-muted underline hover:text-danger">{t("artworks.delete")}</Button>}
                            </header>
                            <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-7 text-ink">{reply.is_deleted ? t("artworks.this-reply-was-deleted") : reply.body}</p>
                            {!reply.is_deleted && user && !reply.is_mine && <Button variant="ghost" type="button" onClick={() => onReport(reply)} className="mt-2 text-xs text-muted underline">{t("artworks.report-reply")}</Button>}
                        </article>
                    ))}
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
            setReportMessage(t("artworks.your-report-has-been-submitted-for-review"));
        },
    });

    const shareArtwork = async () => {
        const url = window.location.origin + '/artworks/' + encodeURIComponent(slug);
        setShareMessage('');
        try {
            if (typeof window.navigator.share === 'function') {
                await window.navigator.share({ title: artwork.title, url });
                setShareMessage(t("artworks.artwork-link-shared"));
                return;
            }
            if (window.navigator.clipboard?.writeText) {
                await window.navigator.clipboard.writeText(url);
                setShareMessage(t("artworks.artwork-link-copied"));
                return;
            }
            setShareMessage(t("artworks.automatic-copying-is-unavailable-artwork-url") + url);
        } catch (error) {
            if (error?.name === 'AbortError') return;
            try {
                if (window.navigator.clipboard?.writeText) {
                    await window.navigator.clipboard.writeText(url);
                    setShareMessage(t("artworks.direct-sharing-was-unavailable-the-artwork-link-was-cop"));
                    return;
                }
            } catch {
                // Fall through to the accessible manual-copy message.
            }
            setShareMessage(t("artworks.sharing-failed-artwork-url") + url);
        }
    };

    const comments = commentsQuery.data?.data ?? [];
    const pagination = commentsQuery.data ?? {};
    const currentPage = pagination.current_page ?? page;

    return (
        <section className="mt-12 border-t border-border pt-8" aria-labelledby="artwork-engagement-title">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 id="artwork-engagement-title" className="text-xl font-black">{t("artworks.discussion-about-this-artwork")}</h2>
                    <p className="mt-1 text-xs text-muted">{t("artworks.engage-with-the-artwork-and-connect-respectfully-with-t")}</p>
                </div>
                <Button variant="ghost" type="button" onClick={shareArtwork} className="border border-border px-4 py-2 text-sm font-semibold hover:border-terracotta-strong">{t("artworks.share-artwork")}</Button>
            </div>
            {shareMessage && <p role="status" className="mt-3 break-words text-xs text-muted">{shareMessage}</p>}

            <div className="mt-5 flex flex-wrap items-center gap-3">
                {canInteract ? (
                    <Button variant="ghost" type="button" disabled={likeMutation.isPending} onClick={() => likeMutation.mutate()} aria-pressed={Boolean(artwork.liked_by_me)} className="inline-flex items-center gap-2 border border-border px-4 py-2 text-sm font-bold disabled:opacity-60">
                        <span aria-hidden="true">{artwork.liked_by_me ? '♥' : '♡'}</span>
                        {artwork.liked_by_me ? t("artworks.liked") : t("artworks.like")}
                    </Button>
                ) : (
                    <Link to="/login" state={{ from: { pathname: '/artworks/' + slug } }} className="border border-border px-4 py-2 text-sm font-bold">{t("artworks.sign-in-to-like")}</Link>
                )}
                <span className="text-sm text-muted">{Number(artwork.likes_count || 0).toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')} پسند</span>
                <span className="text-sm text-muted">{Number(artwork.comments_count || 0).toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')} دیدگاه</span>
                {likeMutation.isError && <span role="alert" className="text-xs text-danger">{t("artworks.could-not-save-your-like")}</span>}
            </div>

            {canInteract ? (
                <form onSubmit={(event) => { event.preventDefault(); if (draft.trim() && !commentMutation.isPending) commentMutation.mutate(); }} className="mt-6">
                    {replyTo && <div className="mb-2 flex items-center justify-between text-xs text-muted"><span>در پاسخ به {replyTo.user?.name || t("artworks.user")}</span><Button variant="ghost" type="button" onClick={() => setReplyTo(null)} className="underline">{t("artworks.cancel-reply")}</Button></div>}
                    <label htmlFor="artwork-comment-body" className="mb-2 block text-sm font-semibold">{replyTo ? t("artworks.your-reply") : t("artworks.your-comment")}</label>
                    <TextareaField id="artwork-comment-body" value={draft} onChange={(event) => setDraft(event.target.value)} rows={3} maxLength={2000} required placeholder={t("artworks.write-your-comment")} className="w-full resize-y border border-border bg-surface px-3 py-3 text-sm leading-7 outline-none focus:border-terracotta-strong" />
                    <div className="mt-2 flex items-center justify-between gap-3">
                        <span className="text-xs text-muted">{draft.length.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')} / ۲۰۰۰</span>
                        <Button variant="ghost" type="submit" disabled={!draft.trim() || commentMutation.isPending} className="bg-ink px-4 py-2 text-sm font-bold text-inverse disabled:opacity-50">{commentMutation.isPending ? t("artworks.submitting") : t("artworks.post-comment")}</Button>
                    </div>
                    {commentMutation.isError && <p role="alert" className="mt-2 text-xs text-danger">{t("artworks.could-not-post-comment-check-the-text-and-try-again")}</p>}
                </form>
            ) : (
                <p className="mt-6 text-sm text-muted"><Link to="/login" state={{ from: { pathname: '/artworks/' + slug } }} className="font-bold text-terracotta-strong underline">{t("artworks.sign-in")}</Link>{t("artworks.to-comment-or-reply")}</p>
            )}

            {reportMessage && <p role="status" className="mt-4 text-xs text-muted">{reportMessage}</p>}
            {reportTarget && (
                <form onSubmit={(event) => { event.preventDefault(); setReportMessage(''); reportMutation.mutate(); }} className="mt-4 border border-border p-4">
                    <p className="text-sm font-bold">{t("artworks.report-comment")}</p>
                    <label htmlFor="artwork-report-reason" className="mt-3 block text-xs text-muted">{t("artworks.reason-for-report")}</label>
                    <SelectField id="artwork-report-reason" value={reportReason} onChange={(event) => setReportReason(event.target.value)} className="mt-1">
                        <option value="spam">{t("artworks.spam")}</option>
                        <option value="harassment">{t("artworks.harassment-or-abuse")}</option>
                        <option value="copyright">{t("artworks.copyright-infringement")}</option>
                        <option value="other">{t("artworks.other")}</option>
                    </SelectField>
                    <div className="mt-3 flex gap-3">
                        <Button variant="ghost" type="submit" disabled={reportMutation.isPending} className="bg-ink px-3 py-2 text-xs font-bold text-inverse">{t("artworks.submit-report")}</Button>
                        <Button variant="ghost" type="button" onClick={() => setReportTarget(null)} className="px-3 py-2 text-xs underline">{t("artworks.cancel")}</Button>
                    </div>
                    {reportMutation.isError && <p role="alert" className="mt-2 text-xs text-danger">{t("artworks.could-not-submit-report")}</p>}
                </form>
            )}

            {deleteMutation.isError && <p role="alert" className="mt-3 text-xs text-danger">{t("artworks.could-not-delete-comment-please-try-again")}</p>}
            <div className="mt-7 space-y-3">
                {commentsQuery.isPending ? <p className="py-6 text-sm text-muted">{t("artworks.loading-comments")}</p> : null}
                {commentsQuery.isError ? <div className="py-6 text-sm text-danger" role="alert">{t('artworks.could-not-load-comments')} <Button variant="ghost" type="button" onClick={() => commentsQuery.refetch()} className="underline">{t("artworks.try-again")}</Button></div> : null}
                {!commentsQuery.isPending && !commentsQuery.isError && comments.length === 0 ? <p className="py-6 text-sm text-muted">{t("artworks.no-comments-yet")}</p> : null}
                {comments.map((comment) => (
                    <CommentItem
                        key={comment.id}
                        comment={comment}
                        user={canInteract ? user : null}
                        onReply={setReplyTo}
                        onDelete={(id) => deleteMutation.mutate(id)}
                        onReport={setReportTarget}
                    />
                ))}
            </div>
            {pagination.last_page > 1 && (
                <nav aria-label={t("artworks.comment-pages")} className="mt-5 flex items-center justify-between gap-3">
                    <Button variant="ghost" type="button" disabled={currentPage <= 1 || commentsQuery.isFetching} onClick={() => { setCommentTargetId(''); setPage(currentPage - 1); }} className="border border-border px-3 py-2 text-xs disabled:opacity-40">{t("artworks.previous-comments")}</Button>
                    <span className="text-xs text-muted">{Number(currentPage).toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')} از {Number(pagination.last_page).toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')}</span>
                    <Button variant="ghost" type="button" disabled={currentPage >= pagination.last_page || commentsQuery.isFetching} onClick={() => { setCommentTargetId(''); setPage(currentPage + 1); }} className="border border-border px-3 py-2 text-xs disabled:opacity-40">{t("artworks.next-comments")}</Button>
                </nav>
            )}
        </section>
    );
}
