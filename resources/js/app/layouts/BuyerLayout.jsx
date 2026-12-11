import { useAuth } from '../../shared/auth';
import { useLanguage } from '../../shared/i18n';
import { WorkspaceLayout } from './WorkspaceLayout';
import { getWorkspacePrimaryLinks } from '../workspaceNavigation';

export function BuyerWorkspaceLayout() {
    const { t } = useLanguage();
    const { user } = useAuth();
    const links = getWorkspacePrimaryLinks('buyer');
    return <WorkspaceLayout title={t('navigation.buyerWorkspace')} links={links} outletContext={{ user }} />;
}
