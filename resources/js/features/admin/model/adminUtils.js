export const api = '/api/v1/admin';
export const statuses = [
    { value: 'pending_review', label: 'admin.status.pendingReview' },
    { value: 'approved', label: 'admin.status.approved' },
    { value: 'changes_requested', label: 'admin.status.changesRequested' },
    { value: 'rejected', label: 'admin.status.rejected' },
];
export const statusLabels = Object.fromEntries(statuses.map((item) => [item.value, item.label]));
export const roleLabels = { buyer: 'admin.roles.buyer', artist: 'admin.roles.artist', admin: 'admin.roles.admin' };
export const dateLabel = (value, locale = 'fa') => {
    if (!value) return '—';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '—' : date.toLocaleDateString(locale === 'fa' ? 'fa-IR' : 'en-US', { dateStyle: 'medium' });
};
