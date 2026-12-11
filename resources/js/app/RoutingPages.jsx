import { useState } from 'react';
import { useLanguage } from '../shared/i18n';
import axios from '../shared/api/httpClient';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link, useOutletContext } from 'react-router-dom';
import { useAuth } from '../shared/auth';
import { useTheme } from '../shared/theme';
import { Button, Checkbox, Container, PageHeader, SectionHeader } from '../shared/ui';

export function ArtistDashboardHome() {
    const { t } = useLanguage();
    const { user, profile, profileLoading, profileError } = useOutletContext();
    return (
        <div className="w-full">
            <PageHeader
                title={<>{t('public.welcome')}{user.name}</>}
                description={t('public.manageYourProfileAndSubmittedArtworksAndConnect')}
            />
            <Container as="section" width="wide" className="space-y-6">
            {profileError && <p role="alert" className="mt-5 text-sm text-warning">{t(profileError)}</p>}
            {profileLoading ? <p className="mt-5 text-sm text-muted">{t('public.loadingProfile')}</p> : (
                <div className="mt-6 rounded-xl bg-canvas p-4">
                    <p className="font-semibold">{profile?.slug ? t('artist.profileReady') : t('artist.completeProfilePrompt')}</p>
                    <Link to="/dashboard/artist/profile" className="mt-3 inline-block text-sm font-bold text-terracotta-strong underline">{t('public.manageProfile')}</Link>
                </div>
            )}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <Link to="/dashboard/artist/artworks" className="rounded-xl border border-border p-5 font-bold hover:border-terracotta">{t('public.artworkManagement')}</Link>
                <Link to="/dashboard/artist/messages" className="rounded-xl border border-border p-5 font-bold hover:border-terracotta">{t('public.directMessages')}</Link>
            </div>
            </Container>
        </div>
    );
}

export function WorkspaceSettingsPage() {
    const { t } = useLanguage();
    const { user } = useAuth();
    const { theme, cycleTheme } = useTheme();
    const queryClient = useQueryClient();
    const preferenceKey = ['notifications', user?.id, 'preferences'];
    const preferencesQuery = useQuery({
        queryKey: preferenceKey,
        queryFn: async ({ signal }) => {
            const { data } = await axios.get('/api/v1/notifications/preferences', { signal });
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
        mutationFn: ({ key, enabled }) => axios.patch('/api/v1/notifications/preferences', { [key]: enabled }),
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
        ['in_app_messages', t('public.newMessages'), t('public.whenYouReceiveANewWorkspaceMessage')],
        ['in_app_follows', t('public.newFollowers'), t('public.whenSomeoneFollowsYou')],
        ['in_app_artwork_likes', t('public.artworkLikes'), t('public.whenSomeoneLikesOneOfYourArtworks')],
        ['in_app_artwork_comments', t('public.artworkComments'), t('public.whenSomeoneCommentsOnOneOfYourArtworks')],
        ['in_app_comment_replies', t('public.commentReplies'), t('public.whenSomeoneRepliesToYourComment')],
    ];
    const [error, setError] = useState('');
    const changePreference = async (key, enabled) => {
        setError('');
        try {
            await updatePreference.mutateAsync({ key, enabled });
        } catch {
            setError(t('public.couldNotSaveSettingsPleaseTryAgain'));
        }
    };

    return (
        <div className="w-full">
            <PageHeader title={t('public.settings')} description={t('public.manageWorkspaceAppearanceAndNotificationPreference')} />
            <Container as="section" width="wide" className="space-y-8">

            <section className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_16rem]" aria-labelledby="appearance-settings-title">
                <div className="min-w-0 border border-divider-group bg-paper p-5 sm:p-6">
                    <SectionHeader id="appearance-settings-title" title={t('public.workspaceTheme')} description={t('settings.appearanceDescription')} />
                </div>
                <div className="flex flex-col justify-center gap-3 border border-divider-group bg-surface-muted p-5">
                    <div>
                        <p className="text-[11px] font-semibold text-muted">{t('public.currentMode')}</p>
                        <p className="mt-1 text-sm font-bold text-ink">{theme === 'dark' ? t('navigation.themeDark') : theme === 'light' ? t('navigation.themeLight') : t('navigation.themeSystem')}</p>
                    </div>
                    <Button type="button" variant="outline" onClick={cycleTheme}>{t('public.changeTheme')}</Button>
                </div>
            </section>

            {user?.role !== 'admin' && (
                <section className="space-y-4" aria-labelledby="notification-settings-title">
                    <SectionHeader
                        id="notification-settings-title"
                        title={t('public.inAppNotifications')}
                        description={t('public.chooseWhichEventsAppearInYourNotificationInbox')}
                        actions={<span className="text-[11px] font-semibold text-muted">{updatePreference.isPending ? t('common.saving') : t('public.savedAutomatically')}</span>}
                    />
                    {preferencesQuery.isError ? <p role="alert" className="text-sm text-danger">{t('public.couldNotLoadNotificationSettingsReloadThePage')}</p> : preferencesQuery.isPending ? <p className="text-sm text-muted">{t('public.loadingSettings')}</p> : (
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
                                        <span className="mt-1 block text-xs leading-6 text-muted">{description}</span>
                                    </span>
                                </Checkbox>
                            ))}
                        </div>
                    )}
                    <p className="text-xs leading-6 text-muted">{t('public.emailAndSmsNotificationsAreDisabledInThisVersio')}</p>
                </section>
            )}
            {error && <p role="alert" className="text-sm text-danger">{t(error)}</p>}
            </Container>
        </div>
    );
}

export function PublicInfoPage({ title, description }) {
    const { t } = useLanguage();
    return (
        <Container as="div" width="reading">
            <p className="text-sm font-bold text-terracotta-strong">{t('common.brand.name')}</p>
            <h1 className="mt-3 text-3xl font-black">{t(title)}</h1>
            <p className="mt-5 leading-8 text-muted">{t(description)}</p>
            <p className="mt-6 border-y border-border bg-surface-muted px-5 py-5 text-sm text-muted">{t('public.thisPageIsListedInTheMvp2RoadmapItsFullPubli')}</p>
        </Container>
    );
}



// Compatibility exports for legacy imports; route composition uses the focused modules directly.
export { RouteLoading, RequireAuth, RequireRole, DashboardIndex, UnauthorizedPage, NotFoundPage } from './router/guards';
export { ArtistWorkspaceLayout } from './layouts/ArtistLayout';
export { BuyerWorkspaceLayout } from './layouts/BuyerLayout';
export { AdminWorkspaceLayout } from './layouts/AdminLayout';


