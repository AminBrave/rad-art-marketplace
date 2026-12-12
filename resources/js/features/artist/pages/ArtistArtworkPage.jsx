import { useOutletContext } from 'react-router-dom';
import { ArtworkStudio } from '../../artworks';

export default function ArtistArtworkPage({ initialCreate = false }) {
    const { user, hasProfile, profileLoading } = useOutletContext();
    return <ArtworkStudio key={initialCreate ? 'create-artwork' : 'artworks-list'} user={user} hasProfile={hasProfile} profileLoading={profileLoading} initialCreate={initialCreate} />;
}
