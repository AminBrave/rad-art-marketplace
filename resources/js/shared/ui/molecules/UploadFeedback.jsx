import { useLanguage } from "../../i18n";
import { cn } from "../../../lib/utils";
import { Progress } from "../atoms/Progress";
import { Text } from "../atoms/Typography";

const labels = { uploading: "در حال بارگذاری", success: "بارگذاری انجام شد", error: "بارگذاری ناموفق بود" };
const statusColor = { error: "danger", success: "success" };

/** MOLECULE — file name, upload status and a progress bar while uploading. Renders nothing when idle. */
export function UploadFeedback({ fileName, status = "idle", progress = 0, message, className }) {
    const { t } = useLanguage();
    if (status === "idle" && !message) return null;
    const safeProgress = Math.max(0, Math.min(100, Number(progress) || 0));

    return (
        <div className={cn("grid gap-2 border border-border bg-paper p-3 text-sm", className)}>
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-ink">{fileName || t("فایل انتخاب‌شده")}</span>
                <Text as="span" size="sm" color={statusColor[status] ?? "muted"}>{t(labels[status] ?? message)}</Text>
            </div>
            {status === "uploading" && <Progress value={safeProgress} label={t("پیشرفت بارگذاری")} />}
            {message && <Text size="xs" color="muted" className="leading-6">{t(message)}</Text>}
        </div>
    );
}
