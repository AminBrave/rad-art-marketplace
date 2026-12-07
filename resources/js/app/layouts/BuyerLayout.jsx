import { useAuth } from '../AuthContext';
import { PublicLayout } from './PublicLayout';

export function BuyerWorkspaceLayout() {
    const { user } = useAuth();
    return <PublicLayout outletContext={{ user }} />;
}
