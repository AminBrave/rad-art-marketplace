import { X } from 'lucide-react';
import { Button, DialogClose, DialogContent, DialogDescription, DialogTitle } from '../../shared/ui';
import { LanguageControl, ThemeControl } from './HeaderControls';
import { NotificationBell } from './NotificationBell';
import { useLanguage } from '../LanguageContext';

/** The slide-in navigation drawer: title, language/theme/notification controls, then the navigation itself. */
export function NavigationDrawer({ title, user, onNavigate, children }) {
    const { t } = useLanguage();
    return (
        <DialogContent placement="drawer" className="flex min-h-0 flex-col">
            <div className="flex shrink-0 items-center justify-between border-b border-border px-5 py-5">
                <div className="min-w-0">
                    <DialogTitle className="text-sm font-extrabold text-ink">{title}</DialogTitle>
                    <DialogDescription className="mt-1 max-w-48 truncate text-xs text-muted">{user?.name}</DialogDescription>
                </div>
                <DialogClose asChild>
                    <Button variant="ghost" size="icon" aria-label={t('بستن منو')} className="size-10 text-muted hover:text-ink"><X size={19} aria-hidden="true" /></Button>
                </DialogClose>
            </div>
            <div className="flex shrink-0 items-center gap-2 border-b border-border px-4 py-3">
                <LanguageControl /><ThemeControl />
                {user && user.role !== 'admin' && <NotificationBell user={user} onNavigate={onNavigate} />}
            </div>
            {children}
        </DialogContent>
    );
}
