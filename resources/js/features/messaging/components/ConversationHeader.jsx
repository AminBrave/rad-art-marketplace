import { Tooltip, DropdownMenu, Button, IconButton, Text } from '../../../shared/ui';
import { useLanguage } from '../../../shared/i18n';
import { Link } from 'react-router-dom';
import { Ban, ChevronRight, Flag, MoreVertical, ShieldCheck } from 'lucide-react';
import { ParticipantAvatar } from './ParticipantAvatar';

const menuItemClass = 'gap-2.5 text-xs font-semibold';

export default function ConversationHeader({
    onBack,
    onPopoverOpenChange,
    onReportConversation,
    onToggleBlock,
    openPopover,
    role,
    safety,
    selected,
    children,
}) {
    const { t } = useLanguage();
    const participantName = selected?.participant?.name;
    const artistSlug = selected?.artist?.slug;
    const artistLabel = t('مشاهده صفحه هنرمند ') + (participantName ?? '');
    const avatar = <ParticipantAvatar name={participantName} className="size-11 outline-3 outline-surface-muted outline-offset-1" />;

    return (
        <header className="relative z-20 shrink-0 border-b border-border bg-paper/95 shadow-soft backdrop-blur after:absolute after:inset-x-0 after:top-0 after:h-1 after:bg-terracotta">
            <div className="flex min-h-14 min-w-0 items-center gap-2 px-3 py-2 pt-3 md:min-h-15 md:gap-3 md:px-4">
                <IconButton label={t('بازگشت به گفتگوها')} variant="secondary" className="size-9 lg:hidden" onClick={onBack}>
                    <ChevronRight size={19} aria-hidden="true" />
                </IconButton>
                {artistSlug ? (
                    <Tooltip content={t('مشاهده پروفایل هنرمند')}>
                        <Link to={'/artists/' + artistSlug} aria-label={artistLabel} className="shrink-0 transition-opacity hover:opacity-90 motion-reduce:transition-none">{avatar}</Link>
                    </Tooltip>
                ) : avatar}
                <div className="min-w-0 flex-1">
                    {role === 'buyer' && artistSlug ? (
                        <Tooltip content={artistLabel}>
                            <Link to={'/artists/' + artistSlug} dir="auto" className="block w-fit max-w-full truncate text-sm font-extrabold leading-6 text-ink no-underline transition-colors hover:text-terracotta-strong sm:text-base">
                                {participantName ?? t('مشاهده هنرمند')}
                            </Link>
                        </Tooltip>
                    ) : (
                        <h2 dir="auto" title={participantName ?? t('گفتگوی خصوصی')} className="truncate text-sm font-extrabold leading-6 text-ink sm:text-base">
                            {participantName ?? t('گفتگوی خصوصی')}
                        </h2>
                    )}
                    <Text size="xs" color="muted" className="truncate">{t('گفتگوی خصوصی مستقیم')}</Text>
                </div>
                <DropdownMenu.Root open={openPopover === 'conversation'} onOpenChange={onPopoverOpenChange}>
                    <Tooltip content={t('گزینه‌های بیشتر')}>
                        <DropdownMenu.Trigger asChild>
                            <Button variant="secondary" size="icon" aria-label={t('گزینه‌های بیشتر گفتگو')} className="size-10 border-transparent text-muted hover:text-ink">
                                <MoreVertical size={19} aria-hidden="true" />
                            </Button>
                        </DropdownMenu.Trigger>
                    </Tooltip>
                    <DropdownMenu.Portal>
                        <DropdownMenu.Content side="bottom" align="end" sideOffset={8} collisionPadding={8} className="z-60 max-h-[min(20rem,var(--radix-dropdown-menu-content-available-height))] min-w-52 max-w-[calc(100vw-1rem)] overflow-y-auto">
                            <DropdownMenu.Item onSelect={onReportConversation} className={menuItemClass}>
                                <Flag size={15} className="shrink-0 text-muted" aria-hidden="true" />
                                <span>{t('گزارش گفتگو')}</span>
                            </DropdownMenu.Item>
                            <DropdownMenu.Item onSelect={onToggleBlock} className={menuItemClass + ' text-danger focus:bg-danger-surface focus:text-danger'}>
                                {safety.blocked_by_me ? <ShieldCheck size={15} className="shrink-0" aria-hidden="true" /> : <Ban size={15} className="shrink-0" aria-hidden="true" />}
                                <span>{safety.blocked_by_me ? t('رفع مسدودسازی کاربر') : t('مسدودسازی کاربر')}</span>
                            </DropdownMenu.Item>
                        </DropdownMenu.Content>
                    </DropdownMenu.Portal>
                </DropdownMenu.Root>
            </div>
            {children}
        </header>
    );
}
