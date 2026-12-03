import { useState } from 'react';
import { useLanguage } from '../../../shared/i18n';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '../../../shared/api/httpClient';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../../../shared/auth';
import { Badge, Button, EmptyState, ErrorState, Heading, Notice, Pagination, SelectField, StatGroup, SuccessState, Text, WorkspacePage } from '../../../shared/ui';
import { AdminUserCardsSkeleton } from '../components/skeletons';
import { api, roleLabels } from '../model/adminUtils';

const roleBadge = { admin: 'accent', artist: 'info' };

export function AdminUsersPage() {
    const { t, locale } = useLanguage();
    const { user } = useAuth();
    const [params, setParams] = useSearchParams();
    const page = Math.max(1, Number(params.get('page')) || 1);
    const [drafts, setDrafts] = useState({});
    const [actionError, setActionError] = useState(''), [message, setMessage] = useState('');
    const [confirmAdminId, setConfirmAdminId] = useState(null);
    const queryClient = useQueryClient();
    const queryKey = ['admin', 'users', user?.id, page];
    const roleMutation = useMutation({
        mutationKey: ['admin', 'users', 'role', user?.id],
        mutationFn: ({ item, role }) => axios.patch(api + '/users/' + item.id + '/role', { role }),
    });
    const busyId = roleMutation.isPending ? roleMutation.variables?.item?.id ?? null : null;
    const usersQuery = useQuery({
        queryKey,
        queryFn: async ({ signal }) => {
            const { data } = await axios.get(api + '/users', { params: { page }, signal });
            return data;
        },
        enabled: user?.role === 'admin' && Boolean(user?.id),
    });
    const result = usersQuery.data;
    const loading = usersQuery.isPending;
    const load = () => { setActionError(''); return usersQuery.refetch(); };
    const error = actionError || (usersQuery.isError
        ? (usersQuery.error.response?.status === 403 ? t("این حساب اجازه مشاهده کاربران را ندارد.") : t("دریافت فهرست کاربران انجام نشد. دوباره تلاش کنید."))
        : '');
    const changePage = (next) => setParams(next > 1 ? { page: String(next) } : {});
    const updateRole = async (item) => {
        const role = drafts[item.id] ?? (item.role === 'buyer' ? '' : item.role);
        if (!['artist', 'admin'].includes(role)) { setActionError(t("یکی از نقش‌های پشتیبانی‌شده را انتخاب کنید.")); return; }
        if (role === 'admin' && item.role !== 'admin' && confirmAdminId !== item.id) {
            setConfirmAdminId(item.id);
            return;
        }
        setActionError(''); setMessage('');
        try {
            const { data } = await roleMutation.mutateAsync({ item, role });
            queryClient.setQueryData(queryKey, (current) => current ? { ...current, data: current.data.map((row) => row.id === item.id ? data.data : row) } : current);
            setDrafts((current) => { const next = { ...current }; delete next[item.id]; return next; });
            setConfirmAdminId(null);
            setMessage(t(data.message ?? "نقش کاربر به‌روزرسانی شد."));
        } catch (e) {
            setActionError(e.response?.status === 403 ? t("سرور اجازه تغییر نقش این حساب را نداد.") : t(e.response?.data?.errors?.role?.[0] ?? e.response?.data?.message ?? "تغییر نقش کاربر انجام نشد."));
        }
    };
    const numberLocale = locale === 'fa' ? 'fa-IR' : 'en-US';
    return (
        <WorkspacePage
            eyebrow={t("مدیریت حساب‌ها")}
            title={t("کاربران")}
            description={t("فهرست حساب‌ها و مدیریت نقش‌های مجاز. ارتقای هر حساب به مدیر، مرحله تأیید جداگانه دارد.")}
            actions={<Button variant="outline" size="sm" onClick={load} loading={loading}>{t("به‌روزرسانی")}</Button>}
        >
            <StatGroup items={[
                { label: t("حساب‌های این صفحه"), value: result?.data?.length?.toLocaleString(numberLocale) },
                { label: t('کل حساب‌ها'), value: result?.total?.toLocaleString(numberLocale) },
            ]} />
            <Text size="xs" color="muted" className="border-s-2 border-sand py-2 pe-4 leading-7">{t("نقش‌های قابل انتخاب «هنرمند» و «مدیر» هستند. ایجاد خریدار از مسیر ثبت‌نام انجام می‌شود و حذف یا تعلیق حساب پشتیبانی نمی‌شود. مدیر نمی‌تواند نقش مدیریتی حساب خودش را حذف کند.")}</Text>
            {message && <SuccessState title={message} />}
            {error && <ErrorState title={t("عملیات انجام نشد")} description={error} onRetry={load} />}
            {loading ? <AdminUserCardsSkeleton count={4} /> : !result?.data?.length ? <EmptyState title={t("کاربری برای نمایش وجود ندارد")} /> : (
                <>
                    <div className="grid gap-x-6 gap-y-2 xl:grid-cols-2">
                        {result.data.map((item) => {
                            const selected = drafts[item.id] ?? (item.role === 'buyer' ? '' : item.role);
                            const selfAdmin = item.id === user?.id && item.role === 'admin';
                            const needsAdminConfirmation = confirmAdminId === item.id && selected === 'admin' && item.role !== 'admin';
                            return (
                                <article key={item.id} className="min-w-0 border-t border-border py-5">
                                    <div className="flex flex-wrap items-start justify-between gap-3">
                                        <div className="grid min-w-0 gap-1">
                                            <Text size="xs" color="muted" className="font-bold">{t('حساب کاربری')} · {item.id}</Text>
                                            <Heading as="h2" size="md" className="break-words">{item.name}</Heading>
                                            <Text dir="ltr" size="xs" color="muted" className="break-all text-start">{item.email}</Text>
                                        </div>
                                        <Badge variant={roleBadge[item.role] ?? 'neutral'}>{t(roleLabels[item.role] ?? item.role)}</Badge>
                                    </div>
                                    <div className="mt-5 border-t border-border/70 pt-4">
                                        {selfAdmin ? <Text size="xs" color="muted" className="leading-6">{t("این حساب مدیر فعلی است؛ تغییر نقش حساب خودتان از این صفحه امکان‌پذیر نیست.")}</Text> : (
                                            <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                                                <SelectField aria-label={t('نقش جدید برای ') + item.name} value={selected} disabled={busyId === item.id} onChange={(event) => { setDrafts((current) => ({ ...current, [item.id]: event.target.value })); setConfirmAdminId(null); }} className="w-full">
                                                    {item.role === 'buyer' && <option value="">{t("انتخاب نقش")}</option>}
                                                    <option value="artist">{t("هنرمند")}</option><option value="admin">{t("مدیر")}</option>
                                                </SelectField>
                                                <Button size="sm" variant="outline" disabled={busyId !== null || !selected || selected === item.role} loading={busyId === item.id} onClick={() => updateRole(item)}>{t("ثبت تغییر")}</Button>
                                            </div>
                                        )}
                                        {needsAdminConfirmation && (
                                            <Notice tone="warning" className="mt-4 items-start">
                                                <div className="grid gap-3">
                                                    <Text size="xs" className="leading-6">{t("این تغییر دسترسی مدیریتی می‌دهد و امکان مدیریت کاربران و محتوای سامانه را فعال می‌کند. آیا ارتقا را تأیید می‌کنید؟")}</Text>
                                                    <div className="flex flex-wrap gap-2">
                                                        <Button size="sm" onClick={() => updateRole(item)} loading={busyId === item.id}>{t("تأیید ارتقا به مدیر")}</Button>
                                                        <Button size="sm" variant="ghost" onClick={() => setConfirmAdminId(null)} disabled={busyId !== null}>{t("انصراف")}</Button>
                                                    </div>
                                                </div>
                                            </Notice>
                                        )}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                    <Pagination currentPage={result.current_page ?? page} lastPage={result.last_page ?? 1} onPageChange={changePage} disabled={loading || busyId !== null} />
                </>
            )}
        </WorkspacePage>
    );
}
