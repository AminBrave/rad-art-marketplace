import { MediaImage, TextareaField, FileInput, Button, IconButton, Text } from '../../../shared/ui';
import { useLanguage } from '../../../shared/i18n';
import { Link } from 'react-router-dom';
import { FileText, LoaderCircle, Paperclip, Send, X } from 'lucide-react';

/** The work the message is about (buyer started from an artwork page). */
function ArtworkReference({ artwork, onRemove }) {
    const { t, locale } = useLanguage();
    const details = [artwork.artist_name, artwork.category, artwork.medium, artwork.dimensions].filter(Boolean).join(' · ');
    return (
        <div role="group" aria-label={t('ارجاع به اثر')} className="mb-3 flex min-w-0 items-center gap-3 border-s border-terracotta bg-surface-muted p-2.5">
            <Link to={'/artworks/' + artwork.slug} className="flex min-w-0 flex-1 items-center gap-3 no-underline">
                <MediaImage src={artwork.image_url} alt={artwork.title} className="size-16 shrink-0 bg-paper" imageClassName="object-contain" loading="eager" />
                <span className="grid min-w-0 gap-1">
                    <Text as="span" size="xs" color="accent" className="font-bold">{t('پاسخ درباره این اثر')}</Text>
                    <strong dir="auto" className="truncate text-xs text-ink">{artwork.title}</strong>
                    <Text as="span" size="xs" color="muted" dir="auto" className="truncate">{details}</Text>
                    {artwork.price && <Text as="span" size="xs" color="muted" className="font-semibold">{t('قیمت')}: {Number(artwork.price).toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')} {t('تومان')}</Text>}
                </span>
            </Link>
            <IconButton label={t('حذف ارجاع به اثر')} variant="ghost" size="sm" className="size-8 shrink-0" onClick={onRemove}><X size={16} aria-hidden="true" /></IconButton>
        </div>
    );
}

/** The message being replied to. */
function ReplyReference({ message, onCancel }) {
    const { t } = useLanguage();
    return (
        <div role="group" aria-label={t('پاسخ انتخاب‌شده')} className="mb-3 flex items-start justify-between gap-3 border-s-2 border-terracotta bg-surface-muted p-3 text-xs">
            <div className="min-w-0">
                <strong>{t('پاسخ به')} <span dir="auto">{message.sender_name ?? t('پیام')}</span></strong>
                <Text dir="auto" size="xs" color="muted" className="mt-1 line-clamp-2">{message.body}</Text>
            </div>
            <IconButton label={t('لغو پاسخ')} variant="ghost" size="sm" className="size-8 shrink-0" onClick={onCancel}><X size={16} aria-hidden="true" /></IconButton>
        </div>
    );
}

/** The file waiting to be sent. */
function AttachmentChip({ file, preview, onRemove }) {
    const { t, locale } = useLanguage();
    return (
        <div className="mt-3 flex w-full max-w-md items-center gap-3 border border-border bg-paper p-2.5">
            <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden bg-surface-muted text-terracotta-strong">
                {preview ? <MediaImage src={preview} alt="" className="size-full" imageClassName="object-cover" loading="eager" /> : <FileText size={18} aria-hidden="true" />}
            </span>
            <span className="grid min-w-0 flex-1">
                <span dir="auto" className="truncate text-xs font-semibold text-ink">{file.name}</span>
                <span role="status" aria-live="polite" aria-atomic="true" className="sr-only">{t('پیوست انتخاب شد:')} {file.name}</span>
                <Text as="span" size="xs" color="muted">{Math.max(1, Math.round(file.size / 1024)).toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')} {t('کیلوبایت')}</Text>
            </span>
            <IconButton label={t('حذف پیوست')} variant="ghost" size="sm" className="size-8 shrink-0 hover:bg-danger-surface hover:text-danger" onClick={onRemove}><X size={16} aria-hidden="true" /></IconButton>
        </div>
    );
}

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
    const { t } = useLanguage();
    const locked = sending || safetyLoading || safety.blocked_by_me || safety.blocked_by_other;

    return (
        <form onSubmit={onSubmit} aria-label={t('ارسال پیام')} className="shrink-0 border-t border-border bg-paper px-2.5 pb-[max(.5rem,env(safe-area-inset-bottom))] pt-2 sm:px-3 sm:py-2">
            {pendingArtwork && <ArtworkReference artwork={pendingArtwork} onRemove={onRemoveArtwork} />}
            {replyTo && <ReplyReference message={replyTo} onCancel={onCancelReply} />}
            <div className="relative flex min-w-0 items-center gap-1.5 border border-border-strong bg-surface p-1.5 shadow-soft transition-[border-color,box-shadow] duration-150 focus-within:border-focus focus-within:ring-3 focus-within:ring-focus/25 motion-reduce:transition-none">
                <div className="min-w-0 flex-1">
                    <TextareaField
                        aria-label={t('متن پیام')}
                        ref={draftRef}
                        value={draft}
                        disabled={locked}
                        onChange={(event) => onDraftChange(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                                event.preventDefault();
                                event.currentTarget.form?.requestSubmit();
                            }
                        }}
                        rows={1}
                        maxLength={5000}
                        placeholder={t('پیام بنویسید…')}
                        className="max-h-28 min-h-9 resize-none overflow-y-auto border-0 bg-transparent py-1.5 ps-10 pe-3 text-sm leading-relaxed focus-visible:outline-hidden sm:min-h-[2.35rem]"
                    />
                    <div className="flex flex-wrap items-center gap-1.5">
                        <label title={t('افزودن تصویر یا PDF')} htmlFor="message-attachment-input" className="absolute start-2 top-1/2 z-10 flex size-9 shrink-0 -translate-y-1/2 cursor-pointer items-center justify-center border border-transparent text-muted transition-colors hover:border-border hover:bg-surface-muted hover:text-terracotta-strong focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus motion-reduce:transition-none">
                            <Paperclip size={18} aria-hidden="true" />
                            <span className="sr-only">{t('افزودن تصویر یا فایل PDF')}</span>
                            <FileInput id="message-attachment-input" ref={fileInputRef} aria-label={t('انتخاب تصویر یا فایل PDF')} aria-describedby="message-attachment-help" disabled={locked} accept="image/jpeg,image/png,image/webp,application/pdf" className="sr-only min-h-0" onChange={onFileChange} />
                        </label>
                        <span id="message-attachment-help" className="sr-only">{t('حداکثر حجم ۱۰ مگابایت؛ فرمت‌های مجاز: JPG، PNG، WebP و PDF')}</span>
                        {selectedFile && <AttachmentChip file={selectedFile} preview={filePreview} onRemove={onRemoveFile} />}
                        {sending && (sendingInAnotherConversation
                            ? <Text as="span" role="status" aria-live="polite" size="xs" color="muted">{t('در حال ارسال در گفتگوی دیگر؛ تا پایان ارسال نمی‌توانید پیام دیگری بفرستید.')}</Text>
                            : selectedFile && <Text as="span" role="status" aria-live="polite" size="xs" color="muted">{uploading ? `${t('بارگذاری')} ${uploadProgress}%` : t('در حال آماده‌سازی پیام…')}</Text>)}
                    </div>
                </div>
                <Button
                    type="submit"
                    size="icon"
                    title={t('ارسال پیام')}
                    aria-label={sending ? t('در حال ارسال پیام') : t('ارسال پیام')}
                    aria-busy={sending}
                    disabled={(!draft.trim() && !selectedFile) || locked}
                    className="size-9 shrink-0 sm:size-[2.35rem] disabled:border-border disabled:bg-surface-muted disabled:text-subtle disabled:opacity-100"
                >
                    {sending ? <LoaderCircle size={19} className="animate-spin motion-reduce:animate-none" aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}
                </Button>
            </div>
        </form>
    );
}
