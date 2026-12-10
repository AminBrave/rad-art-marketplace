import { DropdownMenu, Button } from '../../../shared/ui';
import { useLanguage } from '../../../shared/i18n';
import { Link } from 'react-router-dom';
import { Ban, ChevronRight, Flag, MoreVertical, ShieldCheck } from 'lucide-react';

export default function ConversationHeader({
    avatarInitial,
    avatarTone,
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
    return (
        <header className="relative z-20 shrink-0 border-b border-border bg-[color:color-mix(in_srgb,var(--color-paper)_96%,transparent)] shadow-soft backdrop-blur after:absolute after:inset-x-0 after:top-0 after:h-1 after:bg-terracotta">
            <div className="flex min-h-[3.5rem] min-w-0 items-center gap-2 px-3 py-2 pt-3 md:min-h-[3.75rem] md:gap-3 md:px-4">
                <Button title={t("messaging.back-to-conversations")} variant="ghost"
                        type="button"
                        aria-label={t("messaging.back-to-conversations")}
                        className="min-h-0 p-0 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-canvas text-ink transition hover:bg-surface-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus lg:hidden"
                        onClick={onBack}
                    >
                        <ChevronRight size={19} aria-hidden="true" />
                </Button>
                {selected?.artist?.slug ? (
                    <Link
                            title={t("messaging.view-artist-profile")}
                            to={'/artists/' + selected.artist.slug}
                            aria-label={t("messaging.view-artist-page") + (selected?.participant?.name ?? '')}
                            className="min-h-0 p-0 group flex h-11 w-11 aspect-square shrink-0 items-center justify-center text-inherit no-underline transition-[transform,opacity] hover:-translate-y-px hover:opacity-[.88] focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus motion-reduce:transition-none"
                        >
                            <span
                                aria-hidden="true"
                                className={'relative flex h-full w-full items-center justify-center overflow-hidden border border-border-strong outline outline-[3px] outline-surface-muted [outline-offset:1px] text-sm font-black [box-shadow:0_1px_2px_color-mix(in_srgb,var(--color-ink)_8%,transparent)] ' + avatarTone(selected?.participant?.name)}
                            >
                                {avatarInitial(selected?.participant?.name)}
                            </span>
                    </Link>
                ) : (
                    <div
                        aria-hidden="true"
                        className={'relative flex h-11 w-11 aspect-square shrink-0 items-center justify-center overflow-hidden border border-border-strong outline outline-[3px] outline-surface-muted [outline-offset:1px] text-sm font-black [box-shadow:0_1px_2px_color-mix(in_srgb,var(--color-ink)_8%,transparent)] ' + avatarTone(selected?.participant?.name)}
                    >
                        {avatarInitial(selected?.participant?.name)}
                    </div>
                )}
                <div className="min-w-0 flex-1">
                    {role === 'buyer' && selected?.artist?.slug ? (
                        <Link
                                title={t("messaging.view-artist-page") + (selected.participant.name ?? '')}
                                to={'/artists/' + selected.artist.slug}
                                dir="auto"
                                className="block w-fit max-w-full truncate text-sm font-extrabold leading-6 text-ink transition hover:text-terracotta-strong focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus sm:text-base"
                            >
                                {selected.participant.name ?? t("messaging.view-artist")}
                        </Link>
                    ) : (
                        <h2
                            dir="auto"
                            title={selected?.participant?.name ?? t('messaging.private-conversation')}
                            className="truncate text-sm font-extrabold leading-6 text-ink sm:text-base"
                        >
                            {selected?.participant?.name ?? t('messaging.private-conversation')}
                        </h2>
                    )}
                    <p className="truncate text-[11px] leading-5 text-muted">{t("messaging.private-direct-conversation")}</p>
                </div>
                <DropdownMenu.Root open={openPopover === 'conversation'} onOpenChange={onPopoverOpenChange}>
                    <DropdownMenu.Trigger
                        render={
                            <Button
                                variant="ghost"
                                type="button"
                                aria-label={t("messaging.more-conversation-options")}
                                title={t("messaging.more-options")}
                                className="min-h-0 p-0 flex h-10 w-10 items-center justify-center rounded-full border border-transparent bg-surface-muted text-muted transition-colors hover:border-border-strong hover:bg-surface hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus motion-reduce:transition-none"
                            >
                                <MoreVertical size={19} aria-hidden="true" />
                            </Button>
                        }
                    />
                    <DropdownMenu.Portal>
                        <DropdownMenu.Content
                           
                            side="bottom"
                            align="end"
                            sideOffset={8}
                            collisionPadding={8}
                            className="z-[60] max-h-[min(20rem,var(--rd-menu-content-available-height))] min-w-52 max-w-[calc(100vw-1rem)] overflow-y-auto rounded-lg border border-border bg-paper p-1 shadow-soft"
                        >
                            <DropdownMenu.Item
                                onSelect={onReportConversation}
                                className="flex min-h-10 cursor-pointer items-center gap-2.5 rounded-md px-3 text-start text-xs font-semibold text-ink outline-none transition-colors data-[highlighted]:bg-surface-muted motion-reduce:transition-none"
                            >
                                <Flag size={15} className="shrink-0 text-muted" aria-hidden="true" />
                                <span>{t("messaging.report-conversation")}</span>
                            </DropdownMenu.Item>
                            <DropdownMenu.Item
                                onSelect={onToggleBlock}
                                className="flex min-h-10 cursor-pointer items-center gap-2.5 rounded-md px-3 text-start text-xs font-semibold text-danger outline-none transition-colors data-[highlighted]:bg-danger-surface motion-reduce:transition-none"
                            >
                                {safety.blocked_by_me ? (
                                    <ShieldCheck size={15} className="shrink-0" aria-hidden="true" />
                                ) : (
                                    <Ban size={15} className="shrink-0" aria-hidden="true" />
                                )}
                                <span>{safety.blocked_by_me ? t("messaging.unblock-user") : t("messaging.block-user")}</span>
                            </DropdownMenu.Item>
                        </DropdownMenu.Content>
                    </DropdownMenu.Portal>
                </DropdownMenu.Root>
            </div>
            {children}
        </header>
    );
}
