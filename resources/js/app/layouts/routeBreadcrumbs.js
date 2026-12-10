const routeLabels = [
    [/^\/$/, []],
    [/^\/artworks$/, ['public.artworkGallery']],
    [/^\/artworks\/[^/]+$/, ['public.artworkGallery', 'navigation.artworkDetails']],
    [/^\/artists$/, ['public.artists']],
    [/^\/artists\/[^/]+$/, ['public.artists', 'navigation.artistProfile']],
    [/^\/collections$/, ['public.featuredCollections']],
    [/^\/collections\/[^/]+$/, ['public.featuredCollections', 'navigation.collectionDetails']],
    [/^\/about$/, ['public.aboutUs']],
    [/^\/help$/, ['public.help']],
    [/^\/contact$/, ['public.contactUs']],
    [/^\/login$/, ['auth.signIn']],
    [/^\/register$/, ['auth.createAccount']],
    [/^\/unauthorized$/, ['navigation.unauthorized']],
    [/^\/dashboard$/, ['navigation.dashboard']],
    [/^\/dashboard\/artist$/, ['navigation.artistWorkspace']],
    [/^\/dashboard\/artist\/profile$/, ['navigation.artistWorkspace', 'navigation.profile']],
    [/^\/dashboard\/artist\/settings$/, ['navigation.artistWorkspace', 'navigation.settings']],
    [/^\/dashboard\/artist\/artworks$/, ['navigation.artistWorkspace', 'navigation.content']],
    [/^\/dashboard\/artist\/artworks\/new$/, ['navigation.artistWorkspace', 'navigation.create']],
    [/^\/dashboard\/artist\/messages$/, ['navigation.artistWorkspace', 'navigation.messages']],
    [/^\/dashboard\/buyer$/, ['navigation.buyerWorkspace']],
    [/^\/dashboard\/buyer\/messages$/, ['navigation.buyerWorkspace', 'navigation.messages']],
    [/^\/dashboard\/buyer\/settings$/, ['navigation.buyerWorkspace', 'navigation.settings']],
    [/^\/admin$/, ['navigation.adminWorkspace']],
    [/^\/admin\/users$/, ['navigation.adminWorkspace', 'navigation.users']],
    [/^\/admin\/artworks$/, ['navigation.adminWorkspace', 'navigation.artworks']],
    [/^\/admin\/message-reports$/, ['navigation.adminWorkspace', 'navigation.reports']],
    [/^\/admin\/artwork-comment-reports$/, ['navigation.adminWorkspace', 'navigation.comments']],
    [/^\/admin\/editorial$/, ['navigation.adminWorkspace', 'navigation.editorial']],
    [/^\/admin\/settings$/, ['navigation.adminWorkspace', 'navigation.settings']],
];

const breadcrumbLabelResolvers = {
    'public.artworkGallery': (t) => t('public.artworkGallery'),
    'navigation.artworkDetails': (t) => t('navigation.artworkDetails'),
    'public.artists': (t) => t('public.artists'),
    'navigation.artistProfile': (t) => t('navigation.artistProfile'),
    'public.featuredCollections': (t) => t('public.featuredCollections'),
    'navigation.collectionDetails': (t) => t('navigation.collectionDetails'),
    'public.aboutUs': (t) => t('public.aboutUs'),
    'public.help': (t) => t('public.help'),
    'public.contactUs': (t) => t('public.contactUs'),
    'auth.signIn': (t) => t('auth.signIn'),
    'auth.createAccount': (t) => t('auth.createAccount'),
    'navigation.unauthorized': (t) => t('navigation.unauthorized'),
    'navigation.dashboard': (t) => t('navigation.dashboard'),
    'navigation.artistWorkspace': (t) => t('navigation.artistWorkspace'),
    'navigation.profile': (t) => t('navigation.profile'),
    'navigation.settings': (t) => t('navigation.settings'),
    'navigation.content': (t) => t('navigation.content'),
    'navigation.create': (t) => t('navigation.create'),
    'navigation.messages': (t) => t('navigation.messages'),
    'navigation.buyerWorkspace': (t) => t('navigation.buyerWorkspace'),
    'navigation.adminWorkspace': (t) => t('navigation.adminWorkspace'),
    'navigation.users': (t) => t('navigation.users'),
    'navigation.artworks': (t) => t('navigation.artworks'),
    'navigation.reports': (t) => t('navigation.reports'),
    'navigation.comments': (t) => t('navigation.comments'),
    'navigation.editorial': (t) => t('navigation.editorial'),
    'navigation.pageNotFound': (t) => t('navigation.pageNotFound'),
};

function translateBreadcrumbLabel(key, t) {
    return breadcrumbLabelResolvers[key]?.(t) ?? key;
}

export function getRouteBreadcrumbItems(pathname, t) {
    const path = pathname.replace(/\/$/, '') || '/';
    const match = routeLabels.find(([pattern]) => pattern.test(path));
    const labels = match ? match[1]
        : path.startsWith('/dashboard/artist/') ? ['navigation.artistWorkspace', 'navigation.pageNotFound']
            : path.startsWith('/dashboard/buyer/') ? ['navigation.buyerWorkspace', 'navigation.pageNotFound']
                : path.startsWith('/admin/') ? ['navigation.adminWorkspace', 'navigation.pageNotFound']
                    : ['navigation.pageNotFound'];

    if (path === '/') return [{ label: t('navigation.home') }];

    const items = [{ label: t('navigation.home'), to: '/' }];
    if (labels[0] === 'navigation.artistWorkspace') {
        items.push({ label: translateBreadcrumbLabel(labels[0], t), to: '/dashboard/artist' });
        if (labels.length > 1) items.push({ label: translateBreadcrumbLabel(labels[1], t) });
        return items;
    }
    if (labels[0] === 'navigation.buyerWorkspace') {
        items.push({ label: translateBreadcrumbLabel(labels[0], t), to: '/dashboard/buyer' });
        if (labels.length > 1) items.push({ label: translateBreadcrumbLabel(labels[1], t) });
        return items;
    }
    if (labels[0] === 'navigation.adminWorkspace') {
        items.push({ label: translateBreadcrumbLabel(labels[0], t), to: '/admin' });
        if (labels.length > 1) items.push({ label: translateBreadcrumbLabel(labels[1], t) });
        return items;
    }
    if (labels.length === 2) {
        const parentPath = path.startsWith('/artworks/') ? '/artworks'
            : path.startsWith('/artists/') ? '/artists'
                : path.startsWith('/collections/') ? '/collections' : null;
        if (parentPath) items.push({ label: translateBreadcrumbLabel(labels[0], t), to: parentPath });
        items.push({ label: translateBreadcrumbLabel(labels[1], t) });
        return items;
    }
    items.push({ label: translateBreadcrumbLabel(labels[0], t) });
    return items;
}
