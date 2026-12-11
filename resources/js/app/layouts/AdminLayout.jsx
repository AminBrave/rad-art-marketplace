import { useLanguage } from '../LanguageContext';
import { WorkspaceLayout } from './WorkspaceLayout';
import { getWorkspacePrimaryLinks } from '../workspaceNavigation';

export function AdminWorkspaceLayout() {
    const { t } = useLanguage();
    const links = getWorkspacePrimaryLinks('admin');
    return <WorkspaceLayout title={t('navigation.adminWorkspace')} links={links} />;
}
