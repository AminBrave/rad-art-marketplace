import { useQuery } from '@tanstack/react-query';
import { httpClient } from '../../shared/api';

/** Count of conversations with unread messages for the signed-in artist or buyer (0 for everyone else). */
export function useUnreadConversations(user) {
    const endpoint = user?.role === 'artist' ? '/api/v1/artist/conversations'
        : user?.role === 'buyer' ? '/api/v1/buyer/conversations' : null;
    const query = useQuery({
        queryKey: ['messaging', 'unread-conversations', user?.id],
        queryFn: async ({ signal }) => {
            const { data } = await httpClient.get(endpoint, { params: { filter: 'unread' }, signal });
            return Number(data.total ?? 0);
        },
        enabled: Boolean(user?.id && endpoint),
        staleTime: 15_000,
        refetchInterval: 30_000,
        refetchOnWindowFocus: true,
    });
    return { count: query.data ?? 0, endpoint };
}
