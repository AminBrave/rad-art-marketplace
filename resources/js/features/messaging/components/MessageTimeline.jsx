import { Fragment } from 'react';
import { useLanguage } from '../../../shared/i18n';
import { MessageHistorySkeleton } from './skeletons';
import { MediaImage, Tooltip, DropdownMenu, Button, ButtonLink, ForwardIcon, Notice, Text, TextareaField } from '../../../shared/ui';
import { Link } from 'react-router-dom';
import { ArrowDown, Download, FileText, Flag, Image as ImageIcon, MoreVertical, Pencil, Reply, SmilePlus, Trash2 } from 'lucide-react';
import { cn } from '../../../lib/utils';

const reactionOptions = ['👍', '❤️', '😂', '😮', '🙏', '🎨'];
const numberLocaleFor = (locale) => (locale === 'fa' ? 'fa-IR' : 'en-US');
const menuContentClass = 'z-60 max-h-[min(20rem,var(--radix-dropdown-menu-content-available-height))] min-w-40 max-w-[calc(100vw-1rem)] overflow-y-auto';

function DayDivider({ label }) {
    return (
        <div className="flex shrink-0 justify-center py-1 font-persian">
            <Text as="span" size="xs" color="muted" className="border border-border bg-paper px-3 py-1 font-semibold">{label}</Text>
        </div>
    );
}

/** The artwork a conversation is about, shown inside the first message that references it. */
function ArtworkContext({ artwork }) {
    const { t, locale } = useLanguage();
    const details = [artwork.artist_name, artwork.category, artwork.medium, artwork.dimensions, artwork.year?.toLocaleString?.('fa-IR')].filter(Boolean).join(' · ');
    return (
        <div className="group mb-3 block overflow-hidden border border-border bg-surface">
            <div className="grid min-h-32 grid-cols-[5.75rem_minmax(0,1fr)] items-stretch md:min-h-34 md:grid-cols-[7.25rem_minmax(0,1fr)]">
                <Tooltip content={artwork.title}>
                    <Link to={'/artworks/' + artwork.slug} aria-label={t('مشاهده اثر') + ' ' + artwork.title} className="relative z-0 block min-w-0 text-inherit no-underline focus-visible:relative focus-visible:z-10 focus-visible:-outline-offset-3">
                        <span className="relative block size-full min-h-32 min-w-0 overflow-hidden bg-surface-muted md:min-h-34">
                            <MediaImage src={artwork.image_url} alt={artwork.title} className="absolute inset-0 size-full" imageClassName="object-contain" loading="lazy" decoding="async" />
                        </span>
                    </Link>
                </Tooltip>
                <div className="flex min-w-0 flex-1 cursor-default flex-col items-start justify-center gap-1 p-3 text-start md:p-4">
                    <Text as="span" size="xs" color="accent" className="font-extrabold">{t('اثر مورد گفتگو')}</Text>
                    <strong dir="auto" className="line-clamp-2 max-w-full text-xs font-extrabold leading-relaxed text-ink">{artwork.title}</strong>
                    <Text as="span" dir="auto" size="xs" color="muted" className="line-clamp-2 max-w-full [overflow-wrap:anywhere]">{details}</Text>
                    {artwork.price && <Text as="span" size="xs" color="muted" className="font-bold">{t('قیمت')}: {Number(artwork.price).toLocaleString(numberLocaleFor(locale))} {t('تومان')}</Text>}
                    <ButtonLink to={'/artworks/' + artwork.slug} variant="ghost" size="sm" className="group mt-1 h-auto min-h-0 p-0 text-xs text-terracotta-strong hover:bg-transparent hover:underline">
                        {t('مشاهده جزئیات اثر')}<ForwardIcon size={13} />
                    </ButtonLink>
                </div>
            </div>
        </div>
    );
}

function AttachmentList({ attachments }) {
    const { t, locale } = useLanguage();
    return (
        <ul className="mb-3 grid gap-3">
            {attachments.map((attachment) => {
                const isImage = attachment.mime_type?.startsWith('image/');
                const Icon = isImage ? ImageIcon : FileText;
                return (
                    <li key={attachment.id} className="max-w-full overflow-hidden border border-border bg-paper/80">
                        {isImage && attachment.preview_url && (
                            <a href={attachment.preview_url} target="_blank" rel="noreferrer" aria-label={t('نمایش تصویر ') + attachment.name} className="block bg-surface-muted">
                                <MediaImage src={attachment.preview_url} alt={attachment.name} className="aspect-4/3 max-h-72 w-full" imageClassName="object-contain" loading="lazy" decoding="async" />
                            </a>
                        )}
                        <div className="flex min-w-0 items-center gap-2 p-2.5">
                            <span className="flex size-9 shrink-0 items-center justify-center bg-surface-muted text-terracotta-strong"><Icon size={17} aria-hidden="true" /></span>
                            <div className="min-w-0 flex-1">
                                <Text dir="auto" size="xs" className="truncate font-semibold">{attachment.name}</Text>
                                <Text size="xs" color="muted" className="mt-0.5">{Math.max(1, Math.round(attachment.size_bytes / 1024)).toLocaleString(numberLocaleFor(locale))} {t('کیلوبایت')}</Text>
                            </div>
                            <Tooltip content={t('دانلود فایل')}>
                                <ButtonLink href={attachment.download_url} download variant="secondary" size="sm" aria-label={t('دانلود ') + attachment.name} className="shrink-0 border-transparent text-terracotta-strong">
                                    <Download size={14} aria-hidden="true" /><span>{t('دانلود')}</span>
                                </ButtonLink>
                            </Tooltip>
                        </div>
                    </li>
                );
            })}
        </ul>
    );
}

function ReplyQuote({ reply }) {
    const { t } = useLanguage();
    return (
        <div className="mb-3 border-s-2 border-terracotta bg-surface-muted px-3 py-2 text-xs">
            <strong dir="auto">{reply.sender_name ?? t('پیام قبلی')}</strong>
            <Text dir="auto" size="xs" color="muted" className="mt-1 line-clamp-2">{reply.body ?? t('این پیام حذف شده است.')}</Text>
        </div>
    );
}

function EditForm({ message, draft, busy, onChange, onSubmit, onCancel }) {
    const { t } = useLanguage();
    return (
        <form onSubmit={(event) => onSubmit(event, message)} className="grid gap-2 has-[textarea:focus-visible]:outline-2 has-[textarea:focus-visible]:outline-offset-3 has-[textarea:focus-visible]:outline-focus">
            <TextareaField dir="auto" aria-label={t('متن ویرایش‌شده پیام')} autoFocus value={draft} onChange={(event) => onChange(event.target.value)} rows={3} maxLength={5000} className="min-h-0 p-2 text-sm focus-visible:outline-hidden" />
            <div className="flex gap-2">
                <Button type="submit" variant="contrast" size="sm" disabled={!draft.trim() || busy}>{t('ذخیره')}</Button>
                <Button variant="ghost" size="sm" onClick={onCancel} className="text-muted">{t('انصراف')}</Button>
            </div>
        </form>
    );
}

function ReactionBar({ message, busy, open, onOpenChange, onToggle }) {
    const { t, locale } = useLanguage();
    return (
        <div className="flex min-w-0 flex-wrap items-center gap-1">
            {message.reactions?.filter((reaction) => reaction.count > 0).map((reaction) => (
                <Button key={reaction.emoji} variant="outline" size="sm" disabled={busy} onClick={() => onToggle(message, reaction.emoji)} aria-label={t('واکنش ') + reaction.emoji} aria-pressed={Boolean(reaction.reacted_by_me)} className="min-h-8 gap-1 bg-surface px-2.5 text-xs font-normal leading-none text-muted aria-pressed:border-terracotta aria-pressed:bg-accent-surface aria-pressed:text-terracotta-strong">
                    {reaction.emoji}<span className="tabular-nums">{Number(reaction.count).toLocaleString(numberLocaleFor(locale))}</span>
                </Button>
            ))}
            <DropdownMenu.Root open={open} onOpenChange={onOpenChange}>
                <Tooltip content={t('افزودن واکنش')}>
                    <DropdownMenu.Trigger asChild>
                        <Button variant="outline" size="icon" aria-label={t('افزودن واکنش')} disabled={busy} className="size-8 bg-surface text-muted"><SmilePlus size={15} aria-hidden="true" /></Button>
                    </DropdownMenu.Trigger>
                </Tooltip>
                <DropdownMenu.Portal>
                    <DropdownMenu.Content side="top" align="end" sideOffset={8} collisionPadding={8} className="z-60 flex min-w-0 max-w-[calc(100vw-1rem)] flex-nowrap items-center gap-1 overflow-x-auto p-1.5 [scrollbar-width:none]">
                        {reactionOptions.map((emoji) => {
                            const reacted = message.reactions?.find((item) => item.emoji === emoji)?.reacted_by_me;
                            return (
                                <DropdownMenu.Item key={emoji} disabled={busy} onSelect={() => onToggle(message, emoji)} aria-label={t('واکنش ') + emoji} className={cn('size-9 min-h-0 shrink-0 justify-center p-0 text-base', reacted && 'bg-accent-surface text-terracotta-strong')}>{emoji}</DropdownMenu.Item>
                            );
                        })}
                    </DropdownMenu.Content>
                </DropdownMenu.Portal>
            </DropdownMenu.Root>
        </div>
    );
}

function MessageMenu({ message, own, busy, open, onOpenChange, onCloseAutoFocus, onReply, onReport, onEdit, onDelete }) {
    const { t } = useLanguage();
    const items = [
        { key: 'reply', icon: Reply, label: t('پاسخ'), onSelect: onReply },
        !own && { key: 'report', icon: Flag, label: t('گزارش'), onSelect: onReport },
        own && { key: 'edit', icon: Pencil, label: t('ویرایش'), onSelect: onEdit },
        own && { key: 'delete', icon: Trash2, label: t('حذف'), onSelect: onDelete, danger: true, disabled: busy },
    ].filter(Boolean);

    return (
        <DropdownMenu.Root open={open} onOpenChange={onOpenChange}>
            <Tooltip content={t('عملیات پیام')}>
                <DropdownMenu.Trigger asChild>
                    <Button variant="ghost" size="icon" aria-label={t('عملیات پیام')} className="size-8 text-muted hover:text-ink"><MoreVertical size={16} aria-hidden="true" /></Button>
                </DropdownMenu.Trigger>
            </Tooltip>
            <DropdownMenu.Portal>
                <DropdownMenu.Content side="top" align="end" sideOffset={8} collisionPadding={8} onCloseAutoFocus={onCloseAutoFocus} className={menuContentClass}>
                    {items.map(({ key, icon: Icon, label, onSelect, danger, disabled }) => (
                        <DropdownMenu.Item key={key} disabled={disabled} onSelect={() => onSelect(message)} className={cn('gap-2.5 text-xs font-semibold', danger && 'text-danger focus:bg-danger-surface focus:text-danger')}>
                            <Icon size={15} aria-hidden="true" /><span>{label}</span>
                        </DropdownMenu.Item>
                    ))}
                </DropdownMenu.Content>
            </DropdownMenu.Portal>
        </DropdownMenu.Root>
    );
}

export default function MessageTimeline({
    actionId,
    containerRef,
    draftRef,
    editDraft,
    editingId,
    focusComposerAfterMenuCloseRef,
    formatDayLabel,
    formatTimeLabel,
    loadingOlder,
    messages,
    messagesError,
    messagesLoading,
    newMessageCount,
    olderMessagesError,
    onDeleteMessage,
    onJumpToLatest,
    onPopoverOpenChange,
    onReplyTo,
    onReportMessage,
    onRetryMessages,
    onRetryOlderMessages,
    onSaveEdit,
    onScroll,
    onSetEditDraft,
    onSetEditingId,
    onToggleReaction,
    openPopover,
    userId,
}) {
    const { t, locale } = useLanguage();
    const retry = (onClick) => <Button variant="ghost" size="sm" onClick={onClick} className="shrink-0 font-bold underline underline-offset-4">{t('تلاش دوباره')}</Button>;

    return (
        <div ref={containerRef} onScroll={onScroll} className="relative isolate flex min-h-0 flex-1 flex-col gap-2 overflow-x-hidden overflow-y-auto overscroll-contain bg-canvas px-2.5 py-3 [scrollbar-color:var(--color-border-strong)_transparent] [scrollbar-gutter:stable] [scrollbar-width:thin] md:gap-3 md:px-[clamp(1rem,2.5vw,2rem)] md:py-5" role="log" aria-label={t('پیام‌های گفتگو')} aria-live="polite" aria-relevant="additions">
            {messagesLoading && messages.length === 0 && <MessageHistorySkeleton count={5} className="w-full" />}
            {messagesError && <Notice tone="danger" role="alert" className="m-auto max-w-md flex-col justify-center p-5 text-center" action={retry(onRetryMessages)}>{t(messagesError)}</Notice>}
            {!messagesLoading && !messagesError && messages.length === 0 && <Text size="sm" color="muted" className="m-auto py-6 text-center">{t('هنوز پیامی در این گفتگو وجود ندارد. می‌توانید گفتگو را با یک پیام شروع کنید.')}</Text>}
            {olderMessagesError && <Notice tone="danger" role="alert" className="absolute inset-x-3 top-2 z-20 mx-auto w-fit max-w-full px-4 py-2 text-xs shadow-soft" action={retry(onRetryOlderMessages)}>{t(olderMessagesError)}</Notice>}
            {loadingOlder && <Notice tone="muted" role="status" className="absolute inset-x-0 top-2 z-10 mx-auto w-fit bg-paper/95 px-3 py-1.5 text-xs shadow-soft">{t('در حال دریافت پیام‌های قدیمی‌تر…')}</Notice>}
            {newMessageCount > 0 && (
                <Button variant="secondary" size="sm" onClick={onJumpToLatest} className="absolute bottom-4 start-1/2 z-20 -translate-x-1/2 bg-paper text-terracotta-strong shadow-soft" aria-label={`${newMessageCount} ${t('پیام جدید')}؛ ${t('رفتن به آخر گفتگو')}`}>
                    <ArrowDown size={15} aria-hidden="true" />{Number(newMessageCount).toLocaleString(numberLocaleFor(locale))} {t('پیام جدید')}
                </Button>
            )}
            {messages.map((message, index) => {
                const own = Number(message.sender_id) === Number(userId);
                const deleted = Boolean(message.deleted_at);
                const previousMessage = messages[index - 1];
                const showDayDivider = !previousMessage || new Date(previousMessage.created_at).toDateString() !== new Date(message.created_at).toDateString();
                const busy = actionId === message.id;

                return (
                    <Fragment key={message.id}>
                        {showDayDivider && <DayDivider label={formatDayLabel(message.created_at)} />}
                        <div className={cn('flex w-full min-w-0 shrink-0 px-0.5', own ? 'justify-start' : 'justify-end')}>
                            <article className={cn('rd-message-bubble relative z-0 w-fit min-w-0 max-w-[88%] border px-3 py-2.5 font-persian text-ink md:max-w-[min(76%,42rem)] md:px-3.5 md:py-3', own ? 'rd-message-bubble--own border-[color:color-mix(in_srgb,var(--color-action)_16%,var(--color-border))] bg-(--color-message-own)' : 'rd-message-bubble--peer border-border bg-(--color-message-peer)')}>
                                {message.artwork && <ArtworkContext artwork={message.artwork} />}
                                {message.attachments?.length > 0 && <AttachmentList attachments={message.attachments} />}
                                {message.reply_to && <ReplyQuote reply={message.reply_to} />}
                                {editingId === message.id ? (
                                    <EditForm message={message} draft={editDraft} busy={busy} onChange={onSetEditDraft} onSubmit={onSaveEdit} onCancel={() => onSetEditingId(null)} />
                                ) : (
                                    <p dir="auto" className={cn('whitespace-pre-wrap break-words text-sm leading-relaxed', deleted && 'italic text-muted')}>{message.body ?? t('این پیام حذف شده است.')}</p>
                                )}
                                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                                    <span>{formatTimeLabel(message.created_at)} {message.edited_at && !deleted ? '· ' + t('ویرایش‌شده') : ''}</span>
                                    {own && !deleted && <span aria-label={message.read_at ? t('پیام خوانده شده') : t('پیام ارسال شده')}>{message.read_at ? t('✓✓ خوانده‌شده') : t('✓ ارسال‌شده')}</span>}
                                </div>
                                {!deleted && (
                                    <div className="mt-2 flex min-w-0 flex-wrap items-center justify-end gap-1.5">
                                        <ReactionBar message={message} busy={busy} open={openPopover === 'reactions:' + message.id} onOpenChange={(open) => onPopoverOpenChange('reactions:' + message.id, open)} onToggle={onToggleReaction} />
                                        <MessageMenu
                                            message={message}
                                            own={own}
                                            busy={busy}
                                            open={openPopover === 'message:' + message.id}
                                            onOpenChange={(open) => onPopoverOpenChange('message:' + message.id, open)}
                                            onCloseAutoFocus={(event) => {
                                                if (!focusComposerAfterMenuCloseRef.current) return;
                                                event.preventDefault();
                                                focusComposerAfterMenuCloseRef.current = false;
                                                draftRef.current?.focus();
                                            }}
                                            onReply={(target) => {
                                                focusComposerAfterMenuCloseRef.current = true;
                                                onReplyTo(target);
                                                onSetEditingId(null);
                                            }}
                                            onReport={onReportMessage}
                                            onEdit={(target) => { onSetEditingId(target.id); onSetEditDraft(target.body ?? ''); }}
                                            onDelete={onDeleteMessage}
                                        />
                                    </div>
                                )}
                            </article>
                        </div>
                    </Fragment>
                );
            })}
        </div>
    );
}
