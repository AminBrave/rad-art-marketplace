import { useState } from 'react';
import { useLanguage } from '../shared/i18n';
import { httpClient } from '../shared/api';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../shared/auth';
import { useTheme } from '../shared/theme';
import { Button, Checkbox, PageHeader, SectionHeader, Surface, Text } from '../shared/ui';

export function WorkspaceSettingsPage() {
    const { t } = useLanguage();
    const { user } = useAuth();
    const { theme, cycleTheme } = useTheme();
    const queryClient = useQueryClient();
    const preferenceKey = ['notifications', user?.id, 'preferences'];
    const preferencesQuery = useQuery({
        queryKey: preferenceKey,
        queryFn: async ({ signal }) => {
            const { data } = await httpClient.get('/api/v1/notifications/preferences', { signal });
            return data.data ?? {
                in_app_messages: true,
                in_app_follows: true,
                in_app_artwork_likes: true,
                in_app_artwork_comments: true,
                in_app_comment_replies: true,
                email_available: false,
            };
        },
        enabled: Boolean(user?.id) && user?.role !== 'admin',
    });
    const updatePreference = useMutation({
        mutationKey: ['notifications', 'update-preference', user?.id],
        mutationFn: ({ key, enabled }) => httpClient.patch('/api/v1/notifications/preferences', { [key]: enabled }),
        onMutate: async ({ key, enabled }) => {
            await queryClient.cancelQueries({ queryKey: preferenceKey });
            const previous = queryClient.getQueryData(preferenceKey);
            queryClient.setQueryData(preferenceKey, (current) => ({ ...(current ?? {}), [key]: enabled }));
            return { previous };
        },
        onError: (_, __, context) => {
            if (context?.previous) queryClient.setQueryData(preferenceKey, context.previous);
        },
        onSuccess: ({ data }) => queryClient.setQueryData(preferenceKey, data.data),
    });
    const preferences = preferencesQuery.data ?? {
        in_app_messages: true, in_app_follows: true, in_app_artwork_likes: true,
        in_app_artwork_comments: true, in_app_comment_replies: true,
    };
    const preferenceOptions = [
        ['in_app_messages', t('پیام‌های جدید'), t('هنگامی که پیام تازه‌ای در فضای کاربری دریافت می‌کنید')],
        ['in_app_follows', t('دنبال‌کننده‌های تازه'), t('هنگامی که کاربری شما را دنبال می‌کند')],
        ['in_app_artwork_likes', t('پسندیدن آثار'), t('هنگامی که کسی یکی از آثار شما را می‌پسندد')],
        ['in_app_artwork_comments', t('دیدگاه‌های آثار'), t('هنگامی که کسی درباره یکی از آثار شما دیدگاه می‌نویسد')],
        ['in_app_comment_replies', t('پاسخ به دیدگاه‌ها'), t('هنگامی که کسی به دیدگاه شما پاسخ می‌دهد')],
    ];
    const [error, setError] = useState('');
    const changePreference = async (key, enabled) => {
        setError('');
        try {
            await updatePreference.mutateAsync({ key, enabled });
        } catch {
            setError(t('ذخیره تنظیمات انجام نشد. دوباره تلاش کنید.'));
        }
    };

    return (
        <section className="min-w-0 mx-auto w-full max-w-content space-y-8">
            <PageHeader bleed={false} eyebrow={t('حساب کاربری')} title={t('تنظیمات')} description={t('ترجیحات نمایش و اعلان‌های فضای کاربری را از یک بخش مدیریت کنید.')} />

            <Surface aria-labelledby="appearance-settings-title" className="grid gap-5 p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-center">
                <SectionHeader id="appearance-settings-title" eyebrow={t('نمایش')} title={t('پوسته محیط کاربری')} description={t('ظاهر راد آرت را با نور محیط یا ترجیح خود هماهنگ کنید.')} className="border-0 pb-0" />
                <div className="grid gap-3 bg-surface-muted p-4">
                    <div className="grid gap-1">
                        <Text size="xs" color="muted" className="font-semibold">{t('حالت فعلی')}</Text>
                        <Text size="sm" className="font-bold">{t(theme === 'dark' ? 'تیره' : theme === 'light' ? 'روشن' : 'هماهنگ با دستگاه')}</Text>
                    </div>
                    <Button variant="outline" onClick={cycleTheme}>{t('تغییر پوسته')}</Button>
                </div>
            </Surface>

            {user?.role !== 'admin' && (
                <section className="space-y-4" aria-labelledby="notification-settings-title">
                    <SectionHeader
                        id="notification-settings-title"
                        eyebrow={t('اعلان‌ها')}
                        title={t('اعلان‌های درون‌برنامه‌ای')}
                        description={t('رویدادهایی را که می‌خواهید در صندوق اعلان‌ها ببینید انتخاب کنید.')}
                        actions={<Text as="span" size="xs" color="muted" className="font-semibold">{updatePreference.isPending ? t('در حال ذخیره…') : t('ذخیره خودکار')}</Text>}
                    />
                    {preferencesQuery.isError ? <Text role="alert" size="sm" color="danger">{t('دریافت تنظیمات اعلان‌ها انجام نشد. صفحه را دوباره بارگذاری کنید.')}</Text> : preferencesQuery.isPending ? <Text size="sm" color="muted">{t('در حال دریافت تنظیمات…')}</Text> : (
                        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                            {preferenceOptions.map(([key, label, description]) => (
                                <Checkbox
                                    key={key}
                                    checked={Boolean(preferences[key])}
                                    disabled={updatePreference.isPending || preferencesQuery.isPending || preferencesQuery.isError}
                                    onChange={(event) => changePreference(key, event.target.checked)}
                                    className="flex min-h-24 w-full items-start gap-3 border border-divider-group bg-paper p-4 text-sm leading-6 transition-colors hover:border-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                                >
                                    <span className="min-w-0 flex-1">
                                        <strong className="block font-bold text-ink">{label}</strong>
                                        <Text as="span" size="xs" color="muted" className="mt-1 block">{description}</Text>
                                    </span>
                                </Checkbox>
                            ))}
                        </div>
                    )}
                    <Text size="xs" color="muted">{t('اعلان ایمیلی و پیامکی در این نسخه غیرفعال است.')}</Text>
                </section>
            )}
            {error && <Text role="alert" size="sm" color="danger">{t(error)}</Text>}
        </section>
    );
}

// Compatibility exports for legacy imports; route composition uses the focused modules directly.
export { RouteLoading, RequireAuth, RequireRole, DashboardIndex, UnauthorizedPage, NotFoundPage } from './router/guards';
export { ArtistWorkspaceLayout } from './layouts/ArtistLayout';
export { BuyerWorkspaceLayout } from './layouts/BuyerLayout';
export { AdminWorkspaceLayout } from './layouts/AdminLayout';


