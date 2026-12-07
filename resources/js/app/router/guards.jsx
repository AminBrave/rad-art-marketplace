import { useLanguage } from '../LanguageContext';
import { useAuth } from '../../shared/auth';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { Button, ButtonLink, Container, Heading, Text } from '../../shared/ui';
import { cn } from '../../lib/utils';
import { RouteLoading, WorkspaceAuthLoading } from './RouteLoading';

// Kept so existing imports of RouteLoading from this module keep working.
export { RouteLoading };

const homeFor = (user) => (user?.role === 'admin' ? '/admin' : user?.role === 'buyer' ? '/dashboard/buyer' : '/dashboard/artist');

/** Centered full-page message: a code, a title, an explanation and one way out. */
function StatusPage({ code, title, description, action, className }) {
    return (
        <Container as="div" width="reading" className={cn('grid justify-items-center gap-4 text-center', className)}>
            {code && <Text size="sm" color="accent" className="font-bold">{code}</Text>}
            <Heading as="h1" size="xl">{title}</Heading>
            <Text color="muted" className="leading-8">{description}</Text>
            {action}
        </Container>
    );
}

function AuthUnavailable() {
    const { t } = useLanguage();
    const { authError, refreshUser } = useAuth();
    return (
        <StatusPage
            className="mx-auto max-w-xl px-6 py-20"
            title={t('ارتباط با حساب کاربری برقرار نشد')}
            description={t(authError)}
            action={<Button variant="contrast" size="lg" onClick={refreshUser}>{t('تلاش دوباره')}</Button>}
        />
    );
}

/** Shared gate: waits for the session, then lets `allowed(user)` decide. */
function useGate() {
    const { user, status } = useAuth();
    const location = useLocation();
    return { user, status, location };
}

export function RequireAuth({ children }) {
    const { user, status, location } = useGate();

    if (status === 'loading') return <WorkspaceAuthLoading><RouteLoading label="در حال بررسی نشست کاربری…" /></WorkspaceAuthLoading>;
    if (status === 'error') return <AuthUnavailable />;
    if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
    return children ?? <Outlet />;
}

export function RequireRole({ roles, children }) {
    const { user, status, location } = useGate();

    if (status === 'loading') return <WorkspaceAuthLoading><RouteLoading label="در حال بررسی سطح دسترسی…" /></WorkspaceAuthLoading>;
    if (status === 'error') return <AuthUnavailable />;
    if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
    if (!roles.includes(user.role)) return <Navigate to="/unauthorized" replace />;
    return children ?? <Outlet />;
}

export function DashboardIndex() {
    const { user } = useAuth();
    return <Navigate to={homeFor(user)} replace />;
}

export function UnauthorizedPage() {
    const { t } = useLanguage();
    const { user } = useAuth();
    return (
        <StatusPage
            className="py-24"
            code="۴۰۳"
            title={t('دسترسی به این بخش مجاز نیست')}
            description={t('نقش این حساب اجازه ورود به این فضای کاربری را ندارد. مجوزهای واقعی همچنان در سمت سرور بررسی می‌شوند.')}
            action={<ButtonLink to={user ? homeFor(user) : '/'} variant="contrast" size="lg" className="mt-4">{t('بازگشت')}</ButtonLink>}
        />
    );
}

export function NotFoundPage() {
    const { t } = useLanguage();
    return (
        <StatusPage
            className="py-20"
            code="۴۰۴"
            title={t('این صفحه پیدا نشد')}
            description={t('نشانی واردشده معتبر نیست یا صفحه جابه‌جا شده است.')}
            action={<ButtonLink to="/" variant="contrast" size="lg" className="mt-4">{t('بازگشت به صفحه اصلی')}</ButtonLink>}
        />
    );
}
