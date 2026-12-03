import { ConversationInboxSkeleton } from './skeletons';
import { ParticipantAvatar } from './ParticipantAvatar';
import { Tabs, TabsList, TabsTrigger, TabsContent, Tooltip, DropdownMenu, TextInput, Button, Badge, Heading, Text } from '../../../shared/ui';
import { useLanguage } from '../../../shared/i18n';
import { Archive, ArchiveRestore, Bell, BellOff, Inbox, LoaderCircle, MailOpen, MoreVertical, Search } from 'lucide-react';
import { cn } from '../../../lib/utils';

const filters = [
    { value: 'all', label: 'همه', icon: Inbox },
    { value: 'unread', label: 'خوانده‌نشده', icon: MailOpen },
    { value: 'archived', label: 'بایگانی', icon: Archive },
];

const filterTriggerClass = 'min-h-10 w-full min-w-0 justify-center gap-1.5 px-2 text-xs leading-none data-[state=active]:font-bold data-[state=active]:text-terracotta-strong';

function dateLabel(value, locale) {
    if (!value) return '';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '' : date.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US', { dateStyle: 'short', timeStyle: 'short' });
}

function UnreadBadge({ count }) {
    const { t, locale } = useLanguage();
    const formatted = Number(count).toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US');
    return (
        <Badge aria-label={`${formatted} ${t('پیام خوانده‌نشده')}`} className={cn('h-6 shrink-0 justify-center bg-terracotta px-1.5 py-0 tabular-nums text-inverse', count < 10 ? 'w-6' : 'min-w-8 max-w-12')}>
            {count > 99 ? '۹۹+' : formatted}
        </Badge>
    );
}

/** One conversation row: select target plus a per-thread options menu. */
function ThreadRow({ thread, isActive, isSending, openPopover, onSelect, setPopoverOpen, updateThreadSetting }) {
    const { t, locale } = useLanguage();
    const options = [
        { key: 'archived', icon: thread.archived ? ArchiveRestore : Archive, label: thread.archived ? t('بازگردانی از بایگانی') : t('بایگانی گفتگو'), next: !thread.archived },
        { key: 'muted', icon: thread.muted ? Bell : BellOff, label: thread.muted ? t('فعال کردن اعلان‌ها') : t('بی‌صدا کردن گفتگو'), next: !thread.muted },
    ];
    const preview = thread.last_message?.body ?? (thread.last_message?.deleted_at ? t('پیام حذف شده است') : t('برای شروع گفتگو پیام بفرستید'));

    return (
        <li className={cn('relative transition-colors hover:bg-surface-muted/70 focus-within:bg-surface-muted/70', isActive && 'bg-surface-muted shadow-[inset_-3px_0_0_var(--color-terracotta)]')}>
            <Button variant="ghost" onClick={() => onSelect(thread)} aria-current={isActive ? 'true' : undefined} className="h-auto min-h-19 w-full justify-start gap-3 whitespace-normal px-3 py-3 pe-12 text-start font-normal">
                <ParticipantAvatar name={thread.participant?.name} className="size-10 text-sm" />
                <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                        <strong dir="auto" className="truncate text-sm font-extrabold">{thread.participant?.name ?? t('گفتگو')}</strong>
                        {thread.unread_count > 0 && <UnreadBadge count={thread.unread_count} />}
                    </span>
                    <Text as="span" dir="auto" size="xs" color="muted" className="mt-1 block truncate">{preview}</Text>
                    {isSending && (
                        <Text as="span" role="status" aria-live="polite" size="xs" color="accent" className="mt-1 inline-flex items-center gap-1.5 font-semibold">
                            <LoaderCircle size={12} className="animate-spin motion-reduce:animate-none" aria-hidden="true" />{t('در حال ارسال پیام و پیوست…')}
                        </Text>
                    )}
                    <Text as="span" size="xs" color="subtle" className="mt-1 block tabular-nums">{dateLabel(thread.last_message_at, locale)}</Text>
                </span>
            </Button>
            <div className="absolute end-1 top-1/2 -translate-y-1/2">
                <DropdownMenu.Root open={openPopover === 'thread:' + thread.id} onOpenChange={(open) => setPopoverOpen('thread:' + thread.id, open)}>
                    <Tooltip content={t('گزینه‌های گفتگو')}>
                        <DropdownMenu.Trigger asChild>
                            <Button variant="ghost" size="icon" aria-label={t('گزینه‌های گفتگو')} className="size-8 text-muted hover:text-ink"><MoreVertical size={17} aria-hidden="true" /></Button>
                        </DropdownMenu.Trigger>
                    </Tooltip>
                    <DropdownMenu.Portal>
                        <DropdownMenu.Content side="bottom" align="end" sideOffset={8} collisionPadding={8} className="z-60 max-h-[min(20rem,var(--radix-dropdown-menu-content-available-height))] min-w-48 max-w-[calc(100vw-1rem)] overflow-y-auto">
                            {options.map(({ key, icon: Icon, label, next }) => (
                                <DropdownMenu.Item key={key} onSelect={() => updateThreadSetting(thread, key, next)} className="gap-2.5 text-xs font-semibold">
                                    <Icon size={15} aria-hidden="true" /><span>{label}</span>
                                </DropdownMenu.Item>
                            ))}
                        </DropdownMenu.Content>
                    </DropdownMenu.Portal>
                </DropdownMenu.Root>
            </div>
        </li>
    );
}

export default function MessagingInboxPanel({
    active,
    sendingConversationId,
    hasMoreThreads,
    inboxQuery,
    loadThreads,
    loading,
    loadingMoreThreads,
    onSelectThread,
    openPopover,
    search,
    setPopoverOpen,
    setSearch,
    setThreadFilter,
    threadFilter,
    threads,
    updateThreadSetting,
}) {
    const { t } = useLanguage();
    return (
        <aside aria-label={t('فهرست گفتگوها')} className={cn('h-full min-h-0 flex-col border-e-0 border-border bg-paper md:border-e', active ? 'hidden lg:flex' : 'flex')}>
            <div className="shrink-0 border-b border-border bg-paper px-4 py-4 sm:px-5">
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                        <Heading size="sm">{t('پیام‌ها')}</Heading>
                        <Text size="xs" color="muted" className="mt-0.5">{t('یک بستر امن برای ارتباط خریدار با هنرمند.')}</Text>
                    </div>
                    <Text as="span" size="xs" color="muted" className="mt-1 shrink-0 border-s border-border ps-3 font-bold">{threads.length} {t('گفتگو')}</Text>
                </div>
            </div>
            <Tabs value={threadFilter} onValueChange={setThreadFilter} className="flex min-h-0 flex-1 flex-col">
                <div className="grid shrink-0 gap-3 border-b border-border bg-paper px-3 py-3 sm:px-4">
                    <div className="relative">
                        <Search size={17} aria-hidden="true" className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted" />
                        <TextInput aria-label={t('جستجوی گفتگوها')} value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t('جستجو در گفتگوها…')} className="border-border bg-surface-muted ps-10 pe-4 placeholder:text-muted" />
                    </div>
                    <TabsList aria-label={t('فیلتر گفتگوها')} className="grid w-full grid-cols-3 gap-0">
                        {filters.map(({ value, label, icon: Icon }) => (
                            <TabsTrigger key={value} value={value} className={filterTriggerClass}>
                                <Icon size={14} aria-hidden="true" className="shrink-0" /><span className="truncate">{t(label)}</span>
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </div>
                <TabsContent value={threadFilter} className="flex min-h-0 flex-1 flex-col p-0">
                    {loading ? <ConversationInboxSkeleton count={6} /> : threads.length === 0 ? (
                        inboxQuery.isError ? null : <Text size="sm" color="muted" className="p-5 leading-7">{t('هنوز گفتگویی ندارید. از صفحه هنرمند یا یک اثر، گزینه «پیام مستقیم» را انتخاب کنید.')}</Text>
                    ) : (
                        <ul className="min-h-0 flex-1 divide-y divide-border/70 overflow-y-auto overscroll-contain [scrollbar-color:var(--color-border-strong)_transparent] [scrollbar-width:thin]">
                            {threads.map((thread) => (
                                <ThreadRow
                                    key={thread.id}
                                    thread={thread}
                                    isActive={Number(active) === Number(thread.id)}
                                    isSending={Number(sendingConversationId) === Number(thread.id)}
                                    openPopover={openPopover}
                                    onSelect={onSelectThread}
                                    setPopoverOpen={setPopoverOpen}
                                    updateThreadSetting={updateThreadSetting}
                                />
                            ))}
                        </ul>
                    )}
                </TabsContent>
            </Tabs>
            {hasMoreThreads && <Button variant="secondary" size="sm" disabled={loadingMoreThreads} onClick={() => loadThreads({ append: true })} className="mx-4 my-3 text-terracotta-strong">{loadingMoreThreads ? t('در حال دریافت…') : t('گفتگوهای بیشتر')}</Button>}
        </aside>
    );
}
