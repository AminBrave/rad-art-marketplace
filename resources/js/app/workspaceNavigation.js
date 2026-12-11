const workspaceLinks = {
    artist: [
        { to: '/dashboard/artist', label: 'navigation.dashboard', end: true, shortLabel: 'navigation.dashboard', mobilePrimary: true },
        { to: '/dashboard/artist/artworks', label: 'navigation.myArtworks', shortLabel: 'navigation.myArtworks', mobilePrimary: true, end: true },
        { to: '/dashboard/artist/artworks/new', label: 'navigation.create', shortLabel: 'navigation.create', mobilePrimary: true, end: true },
        { to: '/dashboard/artist/messages', label: 'navigation.messages', shortLabel: 'navigation.messages', mobilePrimary: true },
        { to: '/dashboard/artist/profile', label: 'navigation.profile', shortLabel: 'navigation.profile', mobilePrimary: true },
        { to: '/dashboard/artist/settings', label: 'navigation.settings', shortLabel: 'navigation.settings', mobilePrimary: false },
    ],
    buyer: [
        { to: '/dashboard/buyer', label: 'navigation.dashboard', end: true, shortLabel: 'navigation.dashboard', mobilePrimary: true },
        { to: '/dashboard/buyer/messages', label: 'navigation.messages', shortLabel: 'navigation.messages', mobilePrimary: true },
        { to: '/dashboard/buyer/settings', label: 'navigation.settings', shortLabel: 'navigation.settings', mobilePrimary: true },
    ],
    admin: [
        { to: '/admin', label: 'navigation.dashboard', end: true, shortLabel: 'navigation.dashboard', mobilePrimary: true },
        { to: '/admin/artworks', label: 'navigation.artworks', shortLabel: 'navigation.artworks', mobilePrimary: true },
        { to: '/admin/editorial', label: 'navigation.editorial', shortLabel: 'navigation.editorial', mobilePrimary: true },
        { to: '/admin/users', label: 'navigation.users', shortLabel: 'navigation.users', mobilePrimary: true },
        { to: '/admin/message-reports', label: 'navigation.safety', shortLabel: 'navigation.safety', mobilePrimary: false },
        { to: '/admin/artwork-comment-reports', label: 'navigation.comments', shortLabel: 'navigation.comments', mobilePrimary: false },
        { to: '/admin/settings', label: 'navigation.settings', shortLabel: 'navigation.settings', mobilePrimary: true },
    ],
};

export function getWorkspacePrimaryLinks(role) {
    return workspaceLinks[role] ?? [];
}

export function getWorkspaceMobileLinks(role) {
    return getWorkspacePrimaryLinks(role).filter((item) => item.mobilePrimary !== false);
}
