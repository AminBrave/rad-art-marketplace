import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Bell, CheckCheck, Heart, MessageCircle, Users, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { httpClient } from '../../shared/api';
import { useLanguage } from '../LanguageContext';
import { Badge, Button, CountBadge, Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger, Notice, Text } from '../../shared/ui';
import { NotificationListSkeleton } from '../../features/messaging';
import { cn } from '../../lib/utils';

const kindIcons = { artist_followed: Users, artwork_liked: Heart };

function notificationDate(value, locale = 'fa') {
    if (!value) return '';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '' : date.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US', { dateStyle: 'short', timeStyle: 'short' });
}

function NotificationItem({ item, busy, onOpen }) {
    const { t, locale } = useLanguage();
    const Icon = kindIcons[item.kind] ?? MessageCircle;
    const unread = !item.read_at;
    return (
        <li>
            <Button
                variant="outline"
                disabled={busy}
                onClick={() => onOpen(item)}
                className={cn('h-auto w-full items-start justify-start gap-3 whitespace-normal p-3 text-start font-normal', unread ? 'border-terracotta/25 bg-accent-surface hover:border-terracotta' : 'bg-paper hover:bg-surface-muted')}
            >
                <span className="grid size-10 shrink-0 place-items-center bg-surface-muted text-terracotta-strong"><Icon size={17} aria-hidden="true" /></span>
                <span className="grid min-w-0 flex-1 gap-1">
                    <span className="flex flex-wrap items-center justify-between gap-2">
                        <strong className="text-sm font-bold leading-6 text-ink">{locale === 'en' ? (item.title_en || item.title) : item.title}</strong>
                        {unread && <Badge variant="accent" className="px-2 py-0.5">{t('جدید')}</Badge>}
                    </span>
                    {item.artwork_title && <Text as="span" size="xs" color="muted" className="block truncate">{locale === 'en' ? (item.artwork_title_en || item.artwork_title) : item.artwork_title}</Text>}
                    {item.comment_preview && <Text as="span" size="xs" color="muted" className="line-clamp-2 block leading-6">{item.comment_preview}</Text>}
                    <Text as="span" size="xs" color="muted" className="block tabular-nums">{notificationDate(item.created_at, locale)}</Text>
                </span>
                {unread && <span aria-hidden="true" className="mt-2 size-2 shrink-0 bg-terracotta" />}
            </Button>
        </li>
    );
}

export function NotificationBell({ user, onNavigate }) {
    const { t, locale } = useLanguage();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [open, setOpen] = useState(false);
    const [page, setPage] = useState(1);
    const [actionError, setActionError] = useState('');
    const notificationKey = ['notifications', user?.id, 'list', page];

    const notificationsQuery = useQuery({
        queryKey: notificationKey,
        queryFn: async ({ signal }) => {
            const { data } = await httpClient.get('/api/v1/notifications', { params: { page }, signal });
            return {
                items: data.data ?? [],
                unreadCount: data.unread_count ?? 0,
                lastPage: data.last_page ?? 1,
            };
        },
        enabled: Boolean(user?.id),
        refetchInterval: 30_000,
    });
    const markOneRead = useMutation({
        mutationKey: ['notifications', 'mark-read', user?.id],
        mutationFn: (item) => httpClient.patch('/api/v1/notifications/' + item.id + '/read'),
        onSuccess: (_, item) => {
            queryClient.setQueryData(notificationKey, (current) => current ? {
                ...current,
                items: current.items.map((notification) => notification.id === item.id
                    ? { ...notification, read_at: new Date().toISOString() }
                    : notification),
                unreadCount: Math.max(0, current.unreadCount - 1),
            } : current);
            queryClient.invalidateQueries({ queryKey: ['notifications', user?.id, 'list'] });
        },
    });
    const markAllRead = useMutation({
        mutationKey: ['notifications', 'mark-all-read', user?.id],
        mutationFn: () => httpClient.patch('/api/v1/notifications/read-all'),
        onSuccess: () => {
            queryClient.setQueryData(notificationKey, (current) => current ? {
                ...current,
                items: current.items.map((item) => ({ ...item, read_at: item.read_at ?? new Date().toISOString() })),
                unreadCount: 0,
            } : current);
            queryClient.invalidateQueries({ queryKey: ['notifications', user?.id, 'list'] });
        },
    });

    const items = notificationsQuery.data?.items ?? [];
    const unreadCount = notificationsQuery.data?.unreadCount ?? 0;
    const lastPage = notificationsQuery.data?.lastPage ?? 1;
    const loading = notificationsQuery.isPending;
    const busy = markOneRead.isPending || markAllRead.isPending;
    const error = actionError || (notificationsQuery.isError ? t('دریافت اعلان‌ها انجام نشد.') : '');
    const numberLocale = locale === 'fa' ? 'fa-IR' : 'en-US';

    const openNotification = async (item) => {
        if (busy) return;
        setActionError('');
        setOpen(false);
        onNavigate?.();

        if (!item.read_at) {
            try {
                await markOneRead.mutateAsync(item);
            } catch {
                setActionError(t('به‌روزرسانی وضعیت اعلان انجام نشد.'));
            }
        }

        const inbox = user.role === 'artist' ? '/dashboard/artist/messages' : '/dashboard/buyer/messages';
        navigate(item.target_url || (item.conversation_id
            ? inbox + '?conversation=' + encodeURIComponent(item.conversation_id)
            : '/'));
    };

    const markAll = async () => {
        if (busy || unreadCount === 0) return;
        setActionError('');
        try {
            await markAllRead.mutateAsync();
        } catch {
            setActionError(t('به‌روزرسانی اعلان‌ها انجام نشد.'));
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    variant="outline"
                    aria-label={unreadCount > 0 ? `${t('اعلان‌ها')}، ${unreadCount.toLocaleString(numberLocale)} ${t('خوانده‌نشده')}` : t('اعلان‌ها')}
                    aria-expanded={open}
                    aria-haspopup="dialog"
                    aria-controls="workspace-notification-panel"
                    className="relative bg-paper shadow-soft"
                >
                    <Bell aria-hidden="true" size={17} strokeWidth={1.8} />
                    <span className="hidden sm:inline">{t('اعلان‌ها')}</span>
                    <CountBadge count={unreadCount} aria-live="polite" className="h-auto px-1.5 py-0.5" />
                </Button>
            </DialogTrigger>
            <DialogContent id="workspace-notification-panel" placement="drawer" className="flex w-[min(25rem,100vw)]! flex-col overflow-hidden! p-0! text-start">
                <div className="h-1 shrink-0 bg-terracotta" aria-hidden="true" />
                <div className="flex shrink-0 items-start justify-between gap-3 border-b border-border px-4 py-4 sm:px-5">
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                            <DialogTitle className="text-base">{t('اعلان‌ها')}</DialogTitle>
                            {unreadCount > 0 && <Badge variant="accent">{unreadCount.toLocaleString(numberLocale)} {t('جدید')}</Badge>}
                        </div>
                        <DialogDescription className="mt-1 text-xs leading-6">{t('خبرهای تازه درباره پیام‌ها، آثار و هنرمندان')}</DialogDescription>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                        <Button variant="ghost" size="sm" onClick={markAll} disabled={busy || unreadCount === 0} className="gap-1.5 px-2 text-xs text-terracotta-strong">
                            <CheckCheck size={14} aria-hidden="true" /><span>{t('خواندن همه')}</span>
                        </Button>
                        <DialogClose asChild>
                            <Button variant="ghost" size="icon" aria-label={t('بستن اعلان‌ها')} className="size-9 text-muted hover:text-ink"><X size={17} aria-hidden="true" /></Button>
                        </DialogClose>
                    </div>
                </div>

                {error && <Notice tone="danger" role="alert" className="mx-4 mt-3 px-3 py-2 text-xs leading-6 sm:mx-5">{t(error)}</Notice>}

                <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3 sm:p-4">
                    {loading ? (
                        <div className="grid gap-2 py-1"><NotificationListSkeleton count={3} /></div>
                    ) : items.length === 0 ? (
                        <div className="flex min-h-44 flex-col items-center justify-center gap-1 border border-dashed border-border bg-surface-muted px-5 py-7 text-center">
                            <span className="mb-2 grid size-11 place-items-center bg-paper text-muted shadow-soft"><Bell size={19} aria-hidden="true" /></span>
                            <Text size="sm" className="font-bold">{t('هنوز اعلانی ندارید')}</Text>
                            <Text size="xs" color="muted" className="leading-6">{t('فعالیت‌های تازه در این بخش نمایش داده می‌شوند.')}</Text>
                        </div>
                    ) : (
                        <ul className="grid gap-2">
                            {items.map((item) => <NotificationItem key={item.id} item={item} busy={busy} onOpen={openNotification} />)}
                        </ul>
                    )}
                    {!loading && lastPage > 1 && (
                        <nav aria-label={t('صفحه‌بندی اعلان‌ها')} className="mt-4 flex items-center justify-between gap-3">
                            <Button variant="outline" size="sm" disabled={page <= 1 || notificationsQuery.isFetching} onClick={() => setPage((value) => value - 1)}>{t('جدیدتر')}</Button>
                            <Text as="span" size="xs" color="muted" className="tabular-nums">{page.toLocaleString(numberLocale)} {t('از')} {lastPage.toLocaleString(numberLocale)}</Text>
                            <Button variant="outline" size="sm" disabled={page >= lastPage || notificationsQuery.isFetching} onClick={() => setPage((value) => value + 1)}>{t('قدیمی‌تر')}</Button>
                        </nav>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
