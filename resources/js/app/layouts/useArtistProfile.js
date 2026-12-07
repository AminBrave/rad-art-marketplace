import { useQuery } from '@tanstack/react-query';
import { httpClient } from '../../shared/api';

export const artistProfileKey = (userId) => ['artist-profile', 'me', userId];

/**
 * The signed-in artist's own profile (null when none exists yet). One query key, one cached shape:
 * callers that want a default object pass `select`, instead of caching a different shape under the same key.
 */
export function useArtistProfile(user, options = {}) {
    return useQuery({
        queryKey: artistProfileKey(user?.id),
        queryFn: async ({ signal }) => {
            const { data } = await httpClient.get('/api/v1/artist-profile/me', { signal });
            return data.data ?? null;
        },
        enabled: user?.role === 'artist' && Boolean(user?.id),
        staleTime: 60_000,
        ...options,
    });
}
