import { useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../../shared/auth';
import { WorkspaceLayout } from './WorkspaceLayout';
import { getWorkspacePrimaryLinks } from '../workspaceNavigation';
import { artistProfileKey, useArtistProfile } from './useArtistProfile';

const emptyProfile = {
    display_name: '', display_name_en: '', bio: '', bio_en: '', city: '', city_en: '',
    website_url: '', instagram_handle: '', is_public: true,
};

export function ArtistWorkspaceLayout() {
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const profileKey = artistProfileKey(user?.id);
    const profileQuery = useArtistProfile(user, { select: (data) => data ?? emptyProfile });
    const profile = profileQuery.data ?? (profileQuery.isError ? emptyProfile : null);
    const profileLoading = profileQuery.isPending;
    const hasProfile = Boolean(profile?.display_name?.trim());
    const profileError = profileQuery.isError
        ? (profileQuery.error?.response?.status === 403
            ? 'حساب فعلی اجازه مدیریت این پروفایل را ندارد.'
            : 'دریافت پروفایل هنرمند انجام نشد. می‌توانید دوباره تلاش کنید.')
        : '';
    const setProfile = (nextProfile) => queryClient.setQueryData(profileKey, nextProfile);
    const links = getWorkspacePrimaryLinks('artist');

    return (
        <WorkspaceLayout
            title="فضای هنرمند"
            links={links}
            outletContext={{ user, profile, setProfile, profileLoading, profileError, hasProfile }}
        />
    );
}
