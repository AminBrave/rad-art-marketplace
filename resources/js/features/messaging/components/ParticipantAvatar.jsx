import { Avatar } from '../../../shared/ui';
import { cn } from '../../../lib/utils';
import { avatarInitial, avatarTone } from '../utils/messagingAvatarUtils';

/** Initial-on-tone avatar for a conversation participant; decorative (the name is always shown beside it). */
export function ParticipantAvatar({ name, className }) {
    return <Avatar fallback={avatarInitial(name)} className={cn('aspect-square font-black', avatarTone(name), className)} />;
}
