import { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../../shared/i18n';
import { Container, PublicBreadcrumbs } from '../../../shared/ui';
import MessagingInboxPanel from '../components/MessagingInboxPanel';
import ConversationHeader from '../components/ConversationHeader';
import MessageTimeline from '../components/MessageTimeline';
import MessageComposer from '../components/MessageComposer';
import RelatedArtworkStrip from '../components/RelatedArtworkStrip';
import MessagingStatusBanners from '../components/MessagingStatusBanners';
import { avatarInitial, avatarTone } from '../utils/messagingAvatarUtils';
import axios from '../../../shared/api/httpClient';
import { useMessagingQueries } from '../hooks/useMessagingQueries';
import { useAuth } from '../../../shared/auth';
import { useSearchParams } from 'react-router-dom';

function timeLabel(value, locale) {
    if (!value) return '';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '' : date.toLocaleTimeString(locale === 'fa' ? 'fa-IR' : 'en-US', { hour: '2-digit', minute: '2-digit' });
}

function dayLabel(value, locale) {
    if (!value) return '';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString(locale === 'fa' ? 'fa-IR' : 'en-US', { dateStyle: 'medium' });
}

export default function MessagingCenter({ role }) {
    const { t, locale } = useLanguage();
    const { user } = useAuth();
    const [params, setParams] = useSearchParams();
    const endpoint = role === 'artist' ? '/api/v1/artist/conversations' : '/api/v1/buyer/conversations';
    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [threadFilter, setThreadFilter] = useState('all');
    const [active, setActive] = useState(null);
    const [openPopover, setOpenPopover] = useState(null);
    const setPopoverOpen = (id, open) => setOpenPopover((current) => open ? id : current === id ? null : current);
    const focusComposerAfterMenuCloseRef = useRef(false);
    const { threads, setThreads, loadThreads, inboxQuery, messages, setMessages, setMessagesMeta, messagesQuery, fetchOlderMessages, cancelConversationQueries, safety, setSafety, safetyQuery, detailQuery, markRead, request } = useMessagingQueries({ endpoint, search: debouncedSearch, filter: threadFilter, conversationId: active, userId: user?.id });
    const loading = inboxQuery.isLoading;
    const hasMoreThreads = Boolean(inboxQuery.hasNextPage);
    const loadingMoreThreads = inboxQuery.isFetchingNextPage;
    const messagesLoading = messagesQuery.isLoading;
    const messagesError = messagesQuery.isError && messages.length === 0 ? t("messaging.could-not-load-messages-please-try-again") : '';
    const [draft, setDraft] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [filePreview, setFilePreview] = useState('');
    const [pendingMessageId, setPendingMessageId] = useState(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [uploading, setUploading] = useState(false);
    const [replyTo, setReplyTo] = useState(null);
    const [pendingArtwork, setPendingArtwork] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [editDraft, setEditDraft] = useState('');
    const [loadingOlder, setLoadingOlder] = useState(false);
    const [newMessageCount, setNewMessageCount] = useState(0);
    const [sending, setSending] = useState(false);
    const [sendingConversationId, setSendingConversationId] = useState(null);
    const [actionId, setActionId] = useState(null);
    const [error, setError] = useState('');
    const [olderMessagesError, setOlderMessagesError] = useState('');
    const [notice, setNotice] = useState('');
    const [directStartLoading, setDirectStartLoading] = useState(false);
    const [directStartAttempt, setDirectStartAttempt] = useState(0);
    const [directStartError, setDirectStartError] = useState('');
    const [safetyLoading, setSafetyLoading] = useState(true);
    const messagesContainerRef = useRef(null);
    const messagesRef = useRef(messages);
    const scrollPositionsRef = useRef(new Map());
    const restoredScrollConversationRef = useRef(null);
    const selectedFileRef = useRef(selectedFile);

    useEffect(() => { messagesRef.current = messages; }, [messages]);
    useEffect(() => { selectedFileRef.current = selectedFile; }, [selectedFile]);
    const draftRef = useRef(null);
    const fileInputRef = useRef(null);
    const latestMessageIdRef = useRef(null);
    const activeConversationRef = useRef(null);
    const historyLoadingRef = useRef(false);
    const hasOlderMessagesRef = useRef(false);
    const pendingScrollRestoreRef = useRef(null);
    const draftsByConversationRef = useRef(new Map());
    const filesByConversationRef = useRef(new Map());
    const pendingIdsByConversationRef = useRef(new Map());
    const sendErrorsByConversationRef = useRef(new Map());
    const directStartKeyRef = useRef(null);
    const directStartRequestRef = useRef(null);
    const shouldStickToBottomRef = useRef(true);
    const messageSyncSnapshotRef = useRef({ conversationId: null, lastSyncedAt: null, ids: new Set() });
    const sendingMessageRef = useRef(false);

    useEffect(() => () => {
        directStartRequestRef.current?.abort();
    }, []);

    useEffect(() => {
        const timer = window.setTimeout(() => setDebouncedSearch(search.trim()), 250);
        return () => window.clearTimeout(timer);
    }, [search]);

    const loadThreadsRef = useRef(loadThreads);
    useEffect(() => { loadThreadsRef.current = loadThreads; }, [loadThreads]);

    const updateThreadSetting = async (thread, setting, value) => {
        try {
            await request({ method: 'patch', url: '/api/v1/conversations/' + thread.id + '/settings', data: { [setting]: value } });
            const leavesCurrentFilter = setting === 'archived'
                && (threadFilter === 'archived' ? !value : value);
            if (leavesCurrentFilter) {
                setThreads((current) => current.filter((item) => Number(item.id) !== Number(thread.id)));
            } else {
                setThreads((current) => current.map((item) => Number(item.id) === Number(thread.id)
                    ? { ...item, [setting]: value }
                    : item));
            }
            await loadThreads();
        } catch {
            setError(t("messaging.could-not-update-conversation-settings"));
        }
    };

    const { refetch: refetchMessages } = messagesQuery;
    const loadMessages = useCallback(() => refetchMessages(), [refetchMessages]);

    useEffect(() => {
        const previousConversation = activeConversationRef.current;
        if (previousConversation && previousConversation !== active && messagesContainerRef.current) {
            scrollPositionsRef.current.set(Number(previousConversation), messagesContainerRef.current.scrollTop);
        }
        if (previousConversation && previousConversation !== active && draftRef.current) {
            draftsByConversationRef.current.set(Number(previousConversation), draftRef.current.value);
        }
        if (previousConversation && previousConversation !== active && selectedFileRef.current) {
            filesByConversationRef.current.set(Number(previousConversation), selectedFileRef.current);
        }
        historyLoadingRef.current = false;
        setLoadingOlder(false);
        pendingScrollRestoreRef.current = null;
        restoredScrollConversationRef.current = null;
        activeConversationRef.current = active;
        setOlderMessagesError('');
        setNewMessageCount(0);
        shouldStickToBottomRef.current = true;
        latestMessageIdRef.current = null;
        setDraft(active ? (draftsByConversationRef.current.get(Number(active)) ?? '') : '');
        setSelectedFile(active ? (filesByConversationRef.current.get(Number(active)) ?? null) : null);
        if (!sendingMessageRef.current) {
            setUploadProgress(0);
            setUploading(false);
        }
        setReplyTo(null);
        setEditingId(null);
        setEditDraft('');
        setPendingMessageId(active ? (pendingIdsByConversationRef.current.get(Number(active)) ?? null) : null);
        setActionId(null);
        setOpenPopover(null);
        setError(active ? (sendErrorsByConversationRef.current.get(Number(active)) ?? '') : '');
        setNotice('');
        if (fileInputRef.current) fileInputRef.current.value = '';
        if (draftRef.current) draftRef.current.style.height = 'auto';
        setSafetyLoading(Boolean(active));
        return () => { void cancelConversationQueries(); };
    }, [active, cancelConversationQueries]);

    useEffect(() => {
        const textarea = draftRef.current;
        if (!textarea) return;
        textarea.style.height = 'auto';
        textarea.style.height = Math.min(textarea.scrollHeight, 144) + 'px';
    }, [draft]);

    useEffect(() => {
        if (!selectedFile || !selectedFile.type.startsWith('image/')) { setFilePreview(''); return undefined; }
        const url = window.URL.createObjectURL(selectedFile);
        setFilePreview(url);
        return () => window.URL.revokeObjectURL(url);
    }, [selectedFile]);

    const requestedConversation = params.get('conversation');

    useEffect(() => {
        const id = Number(requestedConversation);
        if (Number.isSafeInteger(id) && id > 0) setActive(id);
    }, [requestedConversation]);

    const artistSlug = params.get('artist');
    const artworkSlug = params.get('artwork');

    useEffect(() => {
        if (role !== 'buyer' || !artistSlug) return undefined;
        const requestKey = artistSlug + ':' + (artworkSlug || '');
        if (directStartKeyRef.current === requestKey) return undefined;
        directStartKeyRef.current = requestKey;
        setDirectStartLoading(true);
        setDirectStartError('');
        setError('');
        const controller = new AbortController();
        directStartRequestRef.current = controller;

        const startConversation = async () => {
            try {
                const { data } = await request({ method: 'post', url: '/api/v1/conversations/direct', data: {
                    artist_slug: artistSlug,
                    artwork_slug: artworkSlug || null,
                }, config: { signal: controller.signal } });
                if (controller.signal.aborted) return;

                // Fetch the canonical thread payload so the artwork context is available
                // immediately, even if the paginated inbox refresh is still in flight.
                const conversationId = Number(data.data.id);
                const { data: conversationResponse } = await axios.get('/api/v1/conversations/' + conversationId, {
                    signal: controller.signal,
                });
                if (controller.signal.aborted) return;

                const conversation = conversationResponse.data;
                const artworkContext = conversation.contexts?.find((context) => context.artwork?.slug === artworkSlug)?.artwork;
                if (artworkContext) setPendingArtwork(artworkContext);
                setThreads((current) => [
                    conversation,
                    ...current.filter((thread) => Number(thread.id) !== conversationId),
                ]);
                setActive(conversationId);
                activeConversationRef.current = conversationId;
                setParams((current) => {
                    const next = new URLSearchParams(current);
                    next.delete('artist');
                    if (artworkSlug) next.set('artwork', artworkSlug);
                    next.set('conversation', String(conversationId));
                    return next;
                }, { replace: true });

                directStartKeyRef.current = null;
                loadThreadsRef.current();
            } catch (requestError) {
                if (!axios.isCancel(requestError) && !controller.signal.aborted) {
                    directStartKeyRef.current = null;
                    setDirectStartError(
                        requestError.response?.status === 403
                            ? t("messaging.a-conversation-cannot-be-started-because-of-access-rest")
                            : requestError.response?.status === 404
                                ? t("messaging.this-artist-or-artwork-is-no-longer-publicly-available")
                                : t("messaging.could-not-start-a-direct-conversation-check-your-connec"),
                    );
                }
            } finally {
                if (directStartRequestRef.current === controller) {
                    directStartRequestRef.current = null;
                    setDirectStartLoading(false);
                }
            }
        };

        startConversation();
        return () => {
            controller.abort();
            if (directStartRequestRef.current === controller) directStartRequestRef.current = null;
            if (directStartKeyRef.current === requestKey) directStartKeyRef.current = null;
        };
    }, [artistSlug, artworkSlug, role, setParams, directStartAttempt, request, setThreads, t]);

    useEffect(() => {
        hasOlderMessagesRef.current = Boolean(messagesQuery.data?.hasOlder);
    }, [messagesQuery.data?.hasOlder]);

    useEffect(() => {
        if (messagesQuery.data?.hasChanges) loadThreadsRef.current();
    }, [messagesQuery.data?.lastSyncedAt, messagesQuery.data?.hasChanges]);

    useEffect(() => {
        const syncAt = messagesQuery.data?.lastSyncedAt;
        if (!active || !syncAt) return;

        const snapshot = messageSyncSnapshotRef.current;
        const currentIds = new Set(messages.map((message) => Number(message.id)));

        if (Number(snapshot.conversationId) !== Number(active) || !snapshot.lastSyncedAt) {
            messageSyncSnapshotRef.current = {
                conversationId: Number(active),
                lastSyncedAt: syncAt,
                ids: currentIds,
            };
            return;
        }

        if (snapshot.lastSyncedAt === syncAt) {
            messageSyncSnapshotRef.current = { ...snapshot, ids: currentIds };
            return;
        }

        const newIncomingCount = messages.filter((message) => (
            !snapshot.ids.has(Number(message.id))
            && Number(message.sender_id) !== Number(user?.id)
        )).length;

        if (newIncomingCount > 0 && !shouldStickToBottomRef.current) {
            setNewMessageCount((count) => count + newIncomingCount);
        }

        messageSyncSnapshotRef.current = {
            conversationId: Number(active),
            lastSyncedAt: syncAt,
            ids: currentIds,
        };
    }, [active, messages, messagesQuery.data?.lastSyncedAt, user?.id]);

    useEffect(() => {
        if (!active || !messages.length) return;
        const hasUnread = messages.some((message) => Number(message.sender_id) !== Number(user?.id) && !message.read_at);
        if (hasUnread) markRead(active).catch(() => {});
    }, [active, messages, user?.id, markRead]);

    useEffect(() => {
        setSafetyLoading(Boolean(active) && safetyQuery.isLoading);
        if (active && safetyQuery.isError) setError(t("messaging.could-not-load-conversation-safety-status"));
    }, [active, safetyQuery.isLoading, safetyQuery.isError, t]);

    useEffect(() => {
        if (!detailQuery.data || threads.some((thread) => Number(thread.id) === Number(active))) return;
        if (threadFilter === 'unread' && !Number(detailQuery.data.unread_count)) return;
        if (threadFilter === 'archived' && !detailQuery.data.archived) return;
        setThreads((current) => [detailQuery.data, ...current]);
    }, [active, detailQuery.data, threads, setThreads, threadFilter]);

    useEffect(() => {
        const container = messagesContainerRef.current;
        if (!container) return undefined;
        const savedScrollTop = active ? scrollPositionsRef.current.get(Number(active)) : null;
        if (savedScrollTop !== null && savedScrollTop !== undefined && Boolean(messagesQuery.data)
            && restoredScrollConversationRef.current !== Number(active)) {
            restoredScrollConversationRef.current = Number(active);
            const frame = window.requestAnimationFrame(() => {
                container.scrollTop = savedScrollTop;
                shouldStickToBottomRef.current = container.scrollHeight - container.scrollTop - container.clientHeight < 120;
            });
            return () => window.cancelAnimationFrame(frame);
        }
        if (pendingScrollRestoreRef.current) {
            const previous = pendingScrollRestoreRef.current;
            pendingScrollRestoreRef.current = null;
            const frame = window.requestAnimationFrame(() => {
                container.scrollTop = previous.scrollTop + (container.scrollHeight - previous.scrollHeight);
            });
            return () => window.cancelAnimationFrame(frame);
        }
        if (!shouldStickToBottomRef.current) return undefined;
        const frame = window.requestAnimationFrame(() => {
            // Keep the log pinned deterministically; CSS smooth scrolling can leave
            // the initial history partway down while the first render is settling.
            container.scrollTop = container.scrollHeight;
        });
        return () => window.cancelAnimationFrame(frame);
    }, [active, messages, messagesQuery.data]);

    const loadOlderMessages = useCallback(async () => {
        const conversationId = activeConversationRef.current;
        if (!conversationId || !(messagesQuery.data?.hasOlder ?? hasOlderMessagesRef.current) || historyLoadingRef.current) return;
        historyLoadingRef.current = true;
        setLoadingOlder(true);
        setOlderMessagesError('');
        const container = messagesContainerRef.current;
        const previousHeight = container?.scrollHeight ?? 0;
        const previousTop = container?.scrollTop ?? 0;
        const beforeId = messagesRef.current?.[0]?.id;
        if (!beforeId) {
            historyLoadingRef.current = false;
            setLoadingOlder(false);
            return;
        }
        try {
            const data = await fetchOlderMessages(beforeId);
            if (Number(activeConversationRef.current) !== Number(conversationId)) return;
            const older = data.data ?? [];
            if (older.length && container) {
                pendingScrollRestoreRef.current = { scrollHeight: previousHeight, scrollTop: previousTop };
                shouldStickToBottomRef.current = false;
                setMessages((current) => {
                    const known = new Set(current.map((message) => Number(message.id)));
                    return [...older.filter((message) => !known.has(Number(message.id))), ...current]
                        .sort((left, right) => Number(left.id) - Number(right.id));
                });
            }
            hasOlderMessagesRef.current = Number(data.current_page ?? 1) < Number(data.last_page ?? 1);
            setMessagesMeta({ hasOlder: hasOlderMessagesRef.current });
        } catch {
            if (Number(activeConversationRef.current) === Number(conversationId)) setOlderMessagesError(t("messaging.could-not-load-older-messages-please-try-again"));
        } finally {
            if (Number(activeConversationRef.current) === Number(conversationId)) {
                historyLoadingRef.current = false;
                setLoadingOlder(false);
            }
        }
    }, [messagesQuery.data?.hasOlder, setMessages, setMessagesMeta, fetchOlderMessages, t]);

    const replaceMessage = (updated) => {
        setMessages((current) => current.map((message) => message.id === updated.id ? updated : message));
    };

    const send = async (event) => {
        event.preventDefault();
        const conversationId = active;
        const body = draft.trim();
        if ((!body && !selectedFile) || !active || sendingMessageRef.current || safetyLoading || safety.blocked_by_me || safety.blocked_by_other) return;
        sendingMessageRef.current = true;
        setSending(true);
        setSendingConversationId(Number(conversationId));
        setError('');
        sendErrorsByConversationRef.current.delete(Number(conversationId));
        const messageClientId = pendingMessageId || (window.crypto?.randomUUID?.() ?? ('msg-' + Date.now() + '-' + Math.random().toString(36).slice(2)));
        setPendingMessageId(messageClientId);
        pendingIdsByConversationRef.current.set(Number(conversationId), messageClientId);
        let messageCreated = false;
        setUploading(false);
        setUploadProgress(0);
        try {
            const { data } = await request({ method: 'post', url: '/api/v1/conversations/' + conversationId + '/messages', data: {
                body: body || t("messaging.attachment"),
                reply_to_id: replyTo?.id ?? null,
                artwork_id: pendingArtwork?.id ?? null,
                client_message_id: messageClientId,
            } });
            let savedMessage = data.data;
            messageCreated = true;
            const attachmentAlreadySaved = selectedFile && savedMessage.attachments?.some((attachment) =>
                attachment.name === selectedFile.name && Number(attachment.size_bytes) === Number(selectedFile.size)
            );
            if (selectedFile && !attachmentAlreadySaved) {
                setUploading(true);
                const formData = new FormData();
                formData.append('file', selectedFile);
                const uploaded = await request({
                    method: 'post',
                    url: '/api/v1/conversations/' + conversationId + '/messages/' + savedMessage.id + '/attachments',
                    data: formData,
                    config: {
                        headers: { 'Content-Type': 'multipart/form-data' },
                        onUploadProgress: (event) => {
                            if (Number(activeConversationRef.current) === Number(conversationId)) {
                                setUploadProgress(event.total ? Math.round((event.loaded * 100) / event.total) : 0);
                            }
                        },
                    },
                });
                savedMessage = { ...savedMessage, attachments: [...(savedMessage.attachments ?? []), { ...uploaded.data.data, download_url: '/api/v1/conversations/' + conversationId + '/messages/' + savedMessage.id + '/attachments/' + uploaded.data.data.id, preview_url: uploaded.data.data.mime_type?.startsWith('image/') ? '/api/v1/conversations/' + conversationId + '/messages/' + savedMessage.id + '/attachments/' + uploaded.data.data.id + '/preview' : null }] };
            }
            if (Number(activeConversationRef.current) === Number(conversationId)) setMessages((current) => current.some((item) => item.id === savedMessage.id) ? current.map((item) => item.id === savedMessage.id ? savedMessage : item) : [...current, savedMessage]);
            pendingIdsByConversationRef.current.delete(Number(conversationId));
            sendErrorsByConversationRef.current.delete(Number(conversationId));
            draftsByConversationRef.current.delete(Number(conversationId));
            filesByConversationRef.current.delete(Number(conversationId));
            if (Number(activeConversationRef.current) === Number(conversationId)) {
                latestMessageIdRef.current = Math.max(Number(latestMessageIdRef.current ?? 0), Number(savedMessage.id));
                shouldStickToBottomRef.current = true;
                draftsByConversationRef.current.delete(Number(conversationId));
                setDraft('');
                if (draftRef.current) draftRef.current.style.height = 'auto';
                if (fileInputRef.current) fileInputRef.current.value = '';
                setSelectedFile(null);
                setPendingMessageId(null);
                pendingIdsByConversationRef.current.delete(Number(conversationId));
                setUploadProgress(0);
                setReplyTo(null);
                setPendingArtwork(null);
                setParams((current) => { const next = new URLSearchParams(current); next.delete('artwork'); return next; }, { replace: true });
                shouldStickToBottomRef.current = true;
            }
            loadThreads();
        } catch (requestError) {
            const sendError = requestError.response?.status === 503 && pendingArtwork
                ? t("messaging.the-database-has-not-yet-been-updated-to-support-artwor")
                : messageCreated && selectedFile
                    ? t("پیام ذخیره شد، اما بارگذاری پیوست انجام نشد. فایل همچنان انتخاب‌شده است؛ برای تلاش دوباره ارسال را بزنید.")
                    : t("messaging.could-not-send-the-message-or-attachment-check-your-con");
            sendErrorsByConversationRef.current.set(Number(conversationId), sendError);
            if (Number(activeConversationRef.current) === Number(conversationId)) setError(sendError);
        } finally {
            setUploading(false);
            setUploadProgress(0);
            sendingMessageRef.current = false;
            setSending(false);
            setSendingConversationId(null);
        }
    };

    const saveEdit = async (event, message) => {
        event.preventDefault();
        const conversationId = active;
        const body = editDraft.trim();
        if (!body || actionId) return;
        setActionId(message.id);
        try {
            const { data } = await request({ method: 'patch', url: '/api/v1/conversations/' + conversationId + '/messages/' + message.id, data: { body } });
            if (Number(activeConversationRef.current) === Number(conversationId)) {
                replaceMessage(data.data);
                loadThreads();
                setEditingId(null);
                setEditDraft('');
            }
        } catch {
            if (Number(activeConversationRef.current) === Number(conversationId)) setError(t("messaging.could-not-edit-the-message-please-try-again"));
        } finally {
            if (Number(activeConversationRef.current) === Number(conversationId)) setActionId(null);
        }
    };

    const deleteMessage = async (message) => {
        const conversationId = active;
        if (actionId || !window.confirm(t("messaging.delete-this-message-for-both-participants"))) return;
        setActionId(message.id);
        try {
            const { data } = await request({ method: 'delete', url: '/api/v1/conversations/' + conversationId + '/messages/' + message.id });
            if (Number(activeConversationRef.current) === Number(conversationId)) {
                replaceMessage(data.data);
                loadThreads();
            }
        } catch {
            if (Number(activeConversationRef.current) === Number(conversationId)) setError(t("messaging.could-not-delete-the-message-please-try-again"));
        } finally {
            if (Number(activeConversationRef.current) === Number(conversationId)) setActionId(null);
        }
    };

    const reportMessage = async (message) => {
        const conversationId = active;
        const details = window.prompt(t("messaging.briefly-explain-why-you-are-reporting-this-message"));
        if (details === null) return;
        try {
            await request({ method: 'post', url: '/api/v1/conversations/' + conversationId + '/messages/' + message.id + '/report', data: { reason: 'other', details } });
            if (Number(activeConversationRef.current) === Number(conversationId)) setNotice(t("messaging.your-report-has-been-submitted-for-review"));
        } catch {
            if (Number(activeConversationRef.current) === Number(conversationId)) setError(t("messaging.could-not-submit-the-report-please-try-again"));
        }
    };

    const reportConversation = async () => {
        const conversationId = active;
        const details = window.prompt(t("messaging.briefly-explain-why-you-are-reporting-this-conversation"));
        if (details === null) return;
        try {
            await request({ method: 'post', url: '/api/v1/conversations/' + conversationId + '/report', data: { reason: 'other', details } });
            if (Number(activeConversationRef.current) === Number(conversationId)) setNotice(t("messaging.conversation-report-submitted-for-review"));
        } catch {
            if (Number(activeConversationRef.current) === Number(conversationId)) setError(t("messaging.could-not-submit-the-conversation-report"));
        }
    };

    const toggleBlock = async () => {
        const conversationId = active;
        try {
            if (safety.blocked_by_me) {
                await request({ method: 'delete', url: '/api/v1/conversations/' + conversationId + '/block' });
                if (Number(activeConversationRef.current) === Number(conversationId)) {
                    setSafety((current) => ({ ...current, blocked_by_me: false }));
                    setNotice(t("messaging.user-unblocked"));
                }
            } else if (window.confirm(t("messaging.blocking-this-user-will-stop-both-participants-from-sen"))) {
                await request({ method: 'post', url: '/api/v1/conversations/' + conversationId + '/block' });
                if (Number(activeConversationRef.current) === Number(conversationId)) {
                    setSafety((current) => ({ ...current, blocked_by_me: true }));
                    setNotice(t("messaging.user-blocked"));
                }
            }
        } catch {
            if (Number(activeConversationRef.current) === Number(conversationId)) setError(t("messaging.could-not-update-the-block-status"));
        }
    };

    const toggleReaction = async (message, emoji) => {
        const conversationId = active;
        if (actionId || message.deleted_at) return;
        const existing = message.reactions?.find((reaction) => reaction.emoji === emoji);
        setActionId(message.id);
        try {
            const { data } = await request({ method: 'post', url: '/api/v1/conversations/' + conversationId + '/messages/' + message.id + '/reactions', data: {
                emoji,
                action: existing?.reacted_by_me ? 'remove' : 'add',
            } });
            if (Number(activeConversationRef.current) === Number(conversationId)) replaceMessage(data.data);
        } catch {
            if (Number(activeConversationRef.current) === Number(conversationId)) setError(t("messaging.could-not-add-the-reaction-please-try-again"));
        } finally { setActionId(null); }
    };

    const selected = threads.find((item) => Number(item.id) === Number(active)) ?? detailQuery.data;

    useEffect(() => {
        if (role !== 'buyer' || !artworkSlug || !selected?.contexts) return;
        const artwork = selected.contexts.find((context) => context.artwork?.slug === artworkSlug)?.artwork;
        if (artwork) setPendingArtwork(artwork);
    }, [role, artworkSlug, selected]);

    return (
        <Container width="wide" className="flex h-full min-h-0 flex-col">
            <div className="shrink-0 py-2">
                <PublicBreadcrumbs />
            </div>
        <section aria-label={t('messaging.messaging-center')} className="flex min-h-0 min-w-0 w-full flex-1 flex-col overflow-hidden font-sans">
            <MessagingStatusBanners
                notice={notice}
                error={error}
                inboxError={inboxQuery.isError}
                directStartLoading={directStartLoading}
                directStartError={directStartError}
                onRetryInbox={loadThreads}
                onRetryDirectStart={() => setDirectStartAttempt((attempt) => attempt + 1)}
            />
            <div className="grid h-full min-h-0 w-full min-w-0 flex-1 grid-cols-1 grid-rows-[minmax(0,1fr)] overflow-hidden border-y border-border bg-surface lg:grid-cols-[minmax(17rem,21rem)_minmax(0,1fr)]">
                <MessagingInboxPanel
                    active={active}
                    sendingConversationId={sendingConversationId}
                    hasMoreThreads={hasMoreThreads}
                    inboxQuery={inboxQuery}
                    loadThreads={loadThreads}
                    loading={loading}
                    loadingMoreThreads={loadingMoreThreads}
                    onSelectThread={(thread) => {
                        setActive(thread.id);
                        setReplyTo(null);
                        setPendingArtwork(null);
                        setEditingId(null);
                        setParams((current) => {
                            const next = new URLSearchParams(current);
                            next.delete('artist');
                            next.delete('artwork');
                            next.set('conversation', String(thread.id));
                            return next;
                        }, { replace: true });
                    }}
                    openPopover={openPopover}
                    search={search}
                    setPopoverOpen={setPopoverOpen}
                    setSearch={setSearch}
                    setThreadFilter={setThreadFilter}
                    threadFilter={threadFilter}
                    threads={threads}
                    updateThreadSetting={updateThreadSetting}
                />
                <div className={active ? 'flex h-full min-h-0 min-w-0 flex-col bg-canvas' : 'hidden h-full min-h-0 min-w-0 flex-col bg-canvas lg:flex'}>
                    {!active ? <div className="m-auto p-8 text-center text-sm text-muted">{t("messaging.select-a-conversation-to-view-messages")}</div> : (
                        <>
                            <ConversationHeader
                                avatarInitial={avatarInitial}
                                avatarTone={avatarTone}
                                onBack={() => {
                                    setActive(null);
                                    setPendingArtwork(null);
                                    setParams((current) => {
                                        const next = new URLSearchParams(current);
                                        next.delete('conversation');
                                        next.delete('artwork');
                                        return next;
                                    }, { replace: true });
                                }}
                                onPopoverOpenChange={(open) => setPopoverOpen('conversation', open)}
                                onReportConversation={reportConversation}
                                onToggleBlock={toggleBlock}
                                openPopover={openPopover}
                                role={role}
                                safety={safety}
                                selected={selected}
                            >
                                <RelatedArtworkStrip
                                contexts={selected?.contexts}
                                role={role}
                                onSelectArtwork={(artwork) => {
                                    setPendingArtwork(artwork);
                                    setParams((current) => {
                                        const next = new URLSearchParams(current);
                                        next.set('artwork', artwork.slug);
                                        return next;
                                    }, { replace: true });
                                }}
                            />

                            </ConversationHeader>
                            <MessageTimeline
                                actionId={actionId}
                                containerRef={messagesContainerRef}
                                draftRef={draftRef}
                                editDraft={editDraft}
                                editingId={editingId}
                                focusComposerAfterMenuCloseRef={focusComposerAfterMenuCloseRef}
                                formatDayLabel={(value) => dayLabel(value, locale)}
                                formatTimeLabel={(value) => timeLabel(value, locale)}
                                loadingOlder={loadingOlder}
                                messages={messages}
                                messagesError={messagesError}
                                messagesLoading={messagesLoading}
                                newMessageCount={newMessageCount}
                                olderMessagesError={olderMessagesError}
                                onDeleteMessage={deleteMessage}
                                onJumpToLatest={() => {
                                    shouldStickToBottomRef.current = true;
                                    setNewMessageCount(0);
                                    const node = messagesContainerRef.current;
                                    node?.scrollTo({ top: node.scrollHeight, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
                                }}
                                onPopoverOpenChange={setPopoverOpen}
                                onReplyTo={setReplyTo}
                                onReportMessage={reportMessage}
                                onRetryMessages={loadMessages}
                                onRetryOlderMessages={loadOlderMessages}
                                onSaveEdit={saveEdit}
                                onScroll={(event) => {
                                    const node = event.currentTarget;
                                    shouldStickToBottomRef.current = node.scrollHeight - node.scrollTop - node.clientHeight < 120;
                                    if (shouldStickToBottomRef.current) setNewMessageCount(0);
                                    if (node.scrollTop < 72 && (messagesQuery.data?.hasOlder ?? hasOlderMessagesRef.current) && !olderMessagesError) loadOlderMessages();
                                }}
                                onSetEditDraft={setEditDraft}
                                onSetEditingId={setEditingId}
                                onToggleReaction={toggleReaction}
                                openPopover={openPopover}
                                userId={user?.id}
                            />
                            {safetyLoading ? <p role="status" className="rounded-editorial border-t border-border bg-surface-muted p-4 text-sm text-muted">{t("messaging.checking-conversation-safety")}</p> : safety.blocked_by_me || safety.blocked_by_other ? <p role="status" className="border-t border-border bg-surface-muted p-4 text-sm text-muted">{safety.blocked_by_me ? t('messaging.label') : t('این گفتگو به‌دلیل تنظیمات ایمنی امکان ارسال پیام ندارد.')}</p> : <MessageComposer
                                draft={draft}
                                draftRef={draftRef}
                                fileInputRef={fileInputRef}
                                filePreview={filePreview}
                                onCancelReply={() => { setReplyTo(null); draftRef.current?.focus(); }}
                                onDraftChange={setDraft}
                                onFileChange={(event) => {
                                    const file = event.target.files?.[0] ?? null;
                                    if (file && file.size > 10 * 1024 * 1024) {
                                        setError(t("messaging.file-size-must-not-exceed-10-mb"));
                                        event.target.value = '';
                                        return;
                                    }
                                    setError('');
                                    setSelectedFile(file);
                                    if (file) filesByConversationRef.current.set(Number(active), file);
                                    else filesByConversationRef.current.delete(Number(active));
                                }}
                                onRemoveArtwork={() => {
                                    setPendingArtwork(null);
                                    draftRef.current?.focus();
                                    setParams((current) => {
                                        const next = new URLSearchParams(current);
                                        next.delete('artwork');
                                        return next;
                                    }, { replace: true });
                                }}
                                onRemoveFile={() => {
                                    setSelectedFile(null);
                                    filesByConversationRef.current.delete(Number(active));
                                    if (fileInputRef.current) { fileInputRef.current.value = ''; fileInputRef.current.focus(); }
                                }}
                                onSubmit={send}
                                pendingArtwork={pendingArtwork}
                                replyTo={replyTo}
                                safety={safety}
                                safetyLoading={safetyLoading}
                                selectedFile={selectedFile}
                                sending={sending}
                                sendingInAnotherConversation={sending && Number(sendingConversationId) !== Number(active)}
                                uploadProgress={uploadProgress}
                                uploading={uploading}
                            />}
                        </>
                    )}
                </div>
            </div>
        </section>
        </Container>
    );
}
