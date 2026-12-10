import { MediaImage, TextareaField, FileInput, Button } from '../../../shared/ui';
import { useLanguage } from '../../../shared/i18n';
import { Link } from 'react-router-dom';
import { FileText, LoaderCircle, Paperclip, Send, X } from 'lucide-react';

export default function MessageComposer({
    draft,
    draftRef,
    fileInputRef,
    filePreview,
    onCancelReply,
    onDraftChange,
    onFileChange,
    onRemoveArtwork,
    onRemoveFile,
    onSubmit,
    pendingArtwork,
    replyTo,
    safety,
    safetyLoading,
    selectedFile,
    sending,
    sendingInAnotherConversation,
    uploadProgress,
    uploading,
}) {
    const { t, locale } = useLanguage();
    return (
        <form onSubmit={onSubmit} aria-label={t("messaging.send-message")} className="shrink-0 border-t border-border bg-paper px-2.5 pb-[max(.5rem,env(safe-area-inset-bottom))] pt-2 sm:px-3 sm:py-2">
            {pendingArtwork && <div role="group" aria-label={t("messaging.artwork-reference")} className="mb-3 flex min-w-0 items-center gap-3 border-s border-terracotta border-[color:color-mix(in_srgb,var(--color-terracotta)_30%,transparent)] bg-surface-muted p-2.5"><Link to={'/artworks/' + pendingArtwork.slug} className="flex min-w-0 flex-1 items-center gap-3  focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"><MediaImage src={pendingArtwork.image_url} alt={pendingArtwork.title} className="h-16 w-16 shrink-0 bg-paper" imageClassName="object-contain" loading="eager" /><span className="min-w-0"><span className="block text-[10px] font-bold text-terracotta-strong">{t("messaging.reply-about-this-artwork")}</span><strong dir="auto" className="mt-1 block truncate text-xs text-ink">{pendingArtwork.title}</strong><span dir="auto" className="mt-1 block truncate text-[10px] text-muted">{[pendingArtwork.artist_name, pendingArtwork.category, pendingArtwork.medium, pendingArtwork.dimensions].filter(Boolean).join(' · ')}</span>{pendingArtwork.price && <span className="mt-1 block text-[10px] font-semibold text-muted">{t('messaging.price')} {Number(pendingArtwork.price).toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')} {t('messaging.toman')}</span>}</span></Link><Button variant="ghost" title={t("messaging.remove-artwork-reference")} type="button" onClick={onRemoveArtwork} aria-label={t("messaging.remove-artwork-reference")} className="min-h-0 p-0 flex h-8 w-8 shrink-0 items-center justify-center  text-muted hover:bg-paper hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"><X size={16} aria-hidden="true" /></Button></div>}
            {replyTo && <div role="group" aria-label={t("messaging.selected-reply")} className="mb-3 flex items-start justify-between gap-3 border-s-2 border-terracotta bg-surface-muted p-3 text-xs"><div><strong>{t('messaging.reply-to')} <span dir="auto">{replyTo.sender_name ?? t('messaging.participant')}</span></strong><p dir="auto" className="mt-1 line-clamp-2 text-muted">{replyTo.body}</p></div><Button variant="ghost" title={t("messaging.cancel-reply")} type="button" onClick={onCancelReply} aria-label={t("messaging.cancel-reply")} className=" p-1 text-muted hover:bg-border focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"><X size={16} aria-hidden="true" /></Button></div>}
            <div className="relative flex min-w-0 items-center gap-1.5  border border-border-strong bg-surface p-[.45rem] shadow-[0_3px_12px_color-mix(in_srgb,var(--color-ink)_6%,transparent)]   max-sm:gap-[.35rem] max-sm: max-sm:p-[.35rem] motion-reduce:transition-none">
                <div className="min-w-0 flex-1"><TextareaField aria-label={t("messaging.message-text")} ref={draftRef} value={draft} disabled={sending || safetyLoading || safety.blocked_by_me || safety.blocked_by_other} onChange={(event) => onDraftChange(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); event.currentTarget.form?.requestSubmit(); } }} rows={1} maxLength={5000} placeholder={t("messaging.write-a-message")} className="max-h-28 min-h-[2.35rem] max-sm:min-h-9 w-full resize-none overflow-y-auto  border-0 bg-transparent ps-10 pe-3 py-[.4rem] text-[14px] leading-[1.65] text-ink outline-none placeholder:text-subtle focus:outline-none focus-visible:outline-none focus:ring-0" />
                    <div className="mt-0 flex flex-wrap items-center gap-1.5"><label title={t("messaging.add-image-or-pdf")} htmlFor="message-attachment-input" className="absolute start-2 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center  border border-transparent bg-transparent text-muted transition-colors hover:border-border hover:bg-surface-muted hover:text-terracotta-strong  motion-reduce:transition-none"><Paperclip size={18} aria-hidden="true" /><span className="sr-only">{t("messaging.add-image-or-pdf")}</span><FileInput id="message-attachment-input" ref={fileInputRef} aria-label={t("messaging.choose-image-or-pdf")} aria-describedby="message-attachment-help" disabled={sending || safetyLoading || safety.blocked_by_me || safety.blocked_by_other} accept="image/jpeg,image/png,image/webp,application/pdf" className="sr-only min-h-0" onChange={onFileChange} /></label><span id="message-attachment-help" className="sr-only">{t("messaging.maximum-size-10-mb-allowed-formats-jpg-png-webp-and-pdf")}</span>{selectedFile && <div className="mt-3 flex w-full max-w-md items-center gap-3  border border-border bg-paper p-2.5"><span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden  bg-surface-muted text-terracotta-strong">{filePreview ? <MediaImage src={filePreview} alt="" className="h-full w-full" imageClassName="object-cover" loading="eager" /> : <FileText size={18} aria-hidden="true" />}</span><span className="min-w-0 flex-1"><span dir="auto" className="block truncate text-xs font-semibold text-ink">{selectedFile.name}</span><span role="status" aria-live="polite" aria-atomic="true" className="sr-only">{t('messaging.attachment-selected')}{selectedFile.name}</span><span className="text-[10px] text-muted">{Math.max(1, Math.round(selectedFile.size / 1024)).toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')} {t('messaging.kb')}</span></span><Button variant="ghost" title={t("messaging.remove-attachment")} type="button" onClick={onRemoveFile} className=" p-1.5 text-muted transition hover:bg-danger-surface hover:text-danger focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus motion-reduce:transition-none" aria-label={t("messaging.remove-attachment")}><X size={16} aria-hidden="true" /></Button></div>}{sending && (sendingInAnotherConversation
                        ? <span role="status" aria-live="polite" className="text-xs text-muted">{t("messaging.sending-in-another-conversation-you-cannot-send-another")}</span>
                        : selectedFile && <span role="status" aria-live="polite" className="text-xs text-muted">{uploading ? `${t('messaging.uploading')} ${uploadProgress}%` : t('messaging.preparing-message')}</span>)}</div>
                </div>
                <Button variant="ghost" title={t("messaging.send-message")} type="submit" aria-label={sending ? t('messaging.sending-message') : t('messaging.sendMessage')} aria-busy={sending} disabled={(!draft.trim() && !selectedFile) || sending || safetyLoading || safety.blocked_by_me || safety.blocked_by_other} className="min-h-0 p-0 flex h-[2.35rem] w-[2.35rem] shrink-0 items-center justify-center border border-terracotta bg-terracotta text-inverse shadow-none transition-transform transition-colors duration-150 hover:-translate-y-px hover:bg-terracotta-strong active:translate-y-0 focus-visible:outline-none focus-visible:ring-0 disabled:cursor-not-allowed disabled:border-border disabled:bg-surface-muted disabled:text-subtle disabled:opacity-100 motion-reduce:transition-none max-sm:h-9 max-sm:w-9">{sending ? <LoaderCircle size={19} className="animate-spin" aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}</Button>
            </div>
        </form>
    );
}
