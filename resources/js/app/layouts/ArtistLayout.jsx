import axios from '../../shared/api/httpClient';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../../shared/auth';
import { useLanguage } from '../../shared/i18n';
import { WorkspaceLayout } from './WorkspaceLayout';
import { getWorkspacePrimaryLinks } from '../workspaceNavigation';

const emptyProfile = {
    display_name: '', display_name_en: '', bio: '', bio_en: '', city: '', city_en: '',
    website_url: '', instagram_handle: '', is_public: true,
};

export function ArtistWorkspaceLayout() {
    const { t } = useLanguage();
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const profileKey = ['artist-profile', 'me', user?.id];
    const profileQuery = useQuery({
        queryKey: profileKey,
        queryFn: async ({ signal }) => {
            const { data } = await axios.get('/api/v1/artist-profile/me', { signal });
            return data.data ?? emptyProfile;
        },
        enabled: Boolean(user?.id),
        staleTime: 60_000,
    });
    const profile = profileQuery.data ?? (profileQuery.isError ? emptyProfile : null);
    const profileLoading = profileQuery.isPending;
    const hasProfile = Boolean(profile?.display_name?.trim());
    const profileError = profileQuery.isError
        ? (profileQuery.error?.response?.status === 403
            ? 'artist.profileAccessDenied'
            : 'artist.profileLoadFailed')
        : '';
    const setProfile = (nextProfile) => queryClient.setQueryData(profileKey, nextProfile);
    const links = getWorkspacePrimaryLinks('artist');

    return (
        <WorkspaceLayout
            title={t('navigation.artistWorkspace')}
            links={links}
            outletContext={{ user, profile, setProfile, profileLoading, profileError, hasProfile }}
        />
    );
}
