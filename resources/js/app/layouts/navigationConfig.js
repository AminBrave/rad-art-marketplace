import {
    BookOpen, Bookmark, CircleHelp, ClipboardCheck, Compass, Flag, House,
    Images, Info, LogIn, LogOut, MessageCircle, PlusCircle,
    Settings as SettingsIcon, UserPlus, UserRound, Users,
} from 'lucide-react';

export const publicDiscoveryLinks = [
    { to: '/', label: 'navigation.home', Icon: House, end: true },
    { to: '/artworks', label: 'navigation.discover', Icon: Compass, end: true },
    { to: '/artists', label: 'navigation.artists', Icon: Users, end: true },
    { to: '/collections', label: 'navigation.collections', Icon: Bookmark, end: true },
];

export const publicInfoLinks = [
    { to: '/about', label: 'navigation.about', Icon: Info, end: true },
    { to: '/help', label: 'navigation.help', Icon: CircleHelp, end: true },
    { to: '/contact', label: 'navigation.contact', Icon: MessageCircle, end: true },
];

export function getPublicWorkspaceLinks(user, profileHref, t) {
    if (!user) return [
        { to: '/login', label: t('navigation.sign-in'), Icon: LogIn, end: true },
        { to: '/register', label: t('navigation.create-an-account'), Icon: UserPlus, end: true },
    ];

    const roleLinks = user.role === 'artist' ? [
        { to: '/dashboard/artist', label: t('navigation.dashboard'), Icon: House, end: true },
        { to: profileHref, label: t(profileHref.startsWith('/artists/') ? 'navigation.profilePreview' : 'navigation.completeProfile'), Icon: UserRound, end: true },
        { to: '/dashboard/artist/artworks', label: t('navigation.content'), Icon: Images, end: true },
        { to: '/dashboard/artist/artworks/new', label: t('navigation.create'), Icon: PlusCircle, end: true },
        { to: '/dashboard/artist/messages', label: t('navigation.messages'), Icon: MessageCircle, end: true },
        { to: '/dashboard/artist/settings', label: t('navigation.settings'), Icon: SettingsIcon, end: true },
    ] : user.role === 'buyer' ? [
        { to: '/dashboard/buyer', label: t('navigation.dashboard'), Icon: House, end: true },
        { to: '/dashboard/buyer/messages', label: t('navigation.messages'), Icon: MessageCircle, end: true },
        { to: '/dashboard/buyer/settings', label: t('navigation.settings'), Icon: SettingsIcon, end: true },
    ] : user.role === 'admin' ? [
        { to: '/admin', label: t('navigation.dashboard'), Icon: House, end: true },
        { to: '/admin/users', label: t('navigation.users'), Icon: Users, end: true },
        { to: '/admin/artworks', label: t('navigation.artworks'), Icon: ClipboardCheck, end: true },
        { to: '/admin/message-reports', label: t('navigation.safety'), Icon: Flag, end: true },
        { to: '/admin/artwork-comment-reports', label: t('navigation.comments'), Icon: Flag, end: true },
        { to: '/admin/editorial', label: t('navigation.editorial'), Icon: BookOpen, end: true },
        { to: '/admin/settings', label: t('navigation.settings'), Icon: SettingsIcon, end: true },
    ] : [];

    return [...roleLinks, { action: 'logout', label: t('navigation.sign-out'), Icon: LogOut }];
}

export const workspaceNavigationIcons = {
    '/dashboard/artist': House,
    '/dashboard/artist/profile': UserRound,
    '/dashboard/artist/artworks': Images,
    '/dashboard/artist/artworks/new': PlusCircle,
    '/dashboard/artist/messages': MessageCircle,
    '/dashboard/artist/settings': SettingsIcon,
    '/dashboard/buyer': House,
    '/dashboard/buyer/messages': MessageCircle,
    '/dashboard/buyer/settings': SettingsIcon,
    '/admin': House,
    '/admin/users': Users,
    '/admin/artworks': ClipboardCheck,
    '/admin/message-reports': Flag,
    '/admin/artwork-comment-reports': Flag,
    '/admin/editorial': BookOpen,
    '/admin/settings': SettingsIcon,
};

export const workspaceNavigationLabels = {
    '/dashboard/artist': 'navigation.dashboard',
    '/dashboard/artist/profile': 'navigation.profile',
    '/dashboard/artist/artworks': 'navigation.content',
    '/dashboard/artist/artworks/new': 'navigation.create',
    '/dashboard/artist/messages': 'navigation.messages',
    '/dashboard/artist/settings': 'navigation.settings',
    '/dashboard/buyer': 'navigation.dashboard',
    '/dashboard/buyer/messages': 'navigation.messages',
    '/dashboard/buyer/settings': 'navigation.settings',
    '/admin': 'navigation.dashboard',
    '/admin/users': 'navigation.users',
    '/admin/artworks': 'navigation.artworks',
    '/admin/message-reports': 'navigation.safety',
    '/admin/artwork-comment-reports': 'navigation.comments',
    '/admin/editorial': 'navigation.editorial',
    '/admin/settings': 'navigation.settings',
};
