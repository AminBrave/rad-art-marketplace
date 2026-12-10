const routeLabels = [
    [/^\/$/, []],
    [/^\/artworks$/, ['گالری آثار']],
    [/^\/artworks\/[^/]+$/, ['گالری آثار', 'جزئیات اثر']],
    [/^\/artists$/, ['هنرمندان']],
    [/^\/artists\/[^/]+$/, ['هنرمندان', 'پروفایل هنرمند']],
    [/^\/collections$/, ['مجموعه‌های منتخب']],
    [/^\/collections\/[^/]+$/, ['مجموعه‌های منتخب', 'جزئیات مجموعه']],
    [/^\/about$/, ['درباره ما']],
    [/^\/help$/, ['راهنما']],
    [/^\/contact$/, ['تماس با ما']],
    [/^\/login$/, ['ورود به حساب']],
    [/^\/register$/, ['ثبت‌نام']],
    [/^\/unauthorized$/, ['دسترسی غیرمجاز']],
    [/^\/dashboard$/, ['داشبورد']],
    [/^\/dashboard\/artist$/, ['داشبورد هنرمند']],
    [/^\/dashboard\/artist\/profile$/, ['داشبورد هنرمند', 'پروفایل']],
    [/^\/dashboard\/artist\/settings$/, ['داشبورد هنرمند', 'تنظیمات']],
    [/^\/dashboard\/artist\/artworks$/, ['داشبورد هنرمند', 'مدیریت آثار']],
    [/^\/dashboard\/artist\/artworks\/new$/, ['داشبورد هنرمند', 'ثبت اثر']],
    [/^\/dashboard\/artist\/messages$/, ['داشبورد هنرمند', 'پیام‌ها']],
    [/^\/dashboard\/buyer$/, ['داشبورد خریدار']],
    [/^\/dashboard\/buyer\/messages$/, ['داشبورد خریدار', 'پیام‌ها']],
    [/^\/dashboard\/buyer\/settings$/, ['داشبورد خریدار', 'تنظیمات']],
    [/^\/admin$/, ['داشبورد مدیریت']],
    [/^\/admin\/users$/, ['داشبورد مدیریت', 'کاربران']],
    [/^\/admin\/artworks$/, ['داشبورد مدیریت', 'بررسی آثار']],
    [/^\/admin\/message-reports$/, ['داشبورد مدیریت', 'گزارش‌های پیام']],
    [/^\/admin\/artwork-comment-reports$/, ['داشبورد مدیریت', 'گزارش دیدگاه‌ها']],
    [/^\/admin\/editorial$/, ['داشبورد مدیریت', 'سردبیری']],
    [/^\/admin\/settings$/, ['داشبورد مدیریت', 'تنظیمات']],
];

export function getRouteBreadcrumbItems(pathname, t) {
    const path = pathname.replace(/\/$/, '') || '/';
    const match = routeLabels.find(([pattern]) => pattern.test(path));
    const labels = match ? match[1]
        : path.startsWith('/dashboard/artist/') ? ['داشبورد هنرمند', 'این صفحه پیدا نشد']
            : path.startsWith('/dashboard/buyer/') ? ['داشبورد خریدار', 'این صفحه پیدا نشد']
                : path.startsWith('/admin/') ? ['داشبورد مدیریت', 'این صفحه پیدا نشد']
                    : ['این صفحه پیدا نشد'];

    if (path === '/') return [{ label: t('navigation.home') }];

    const items = [{ label: t('navigation.home'), to: '/' }];
    if (labels[0] === 'داشبورد هنرمند') {
        items.push({ label: t(labels[0]), to: '/dashboard/artist' });
        if (labels.length > 1) items.push({ label: t(labels[1]) });
        return items;
    }
    if (labels[0] === 'داشبورد خریدار') {
        items.push({ label: t(labels[0]), to: '/dashboard/buyer' });
        if (labels.length > 1) items.push({ label: t(labels[1]) });
        return items;
    }
    if (labels[0] === 'داشبورد مدیریت') {
        items.push({ label: t(labels[0]), to: '/admin' });
        if (labels.length > 1) items.push({ label: t(labels[1]) });
        return items;
    }
    if (labels.length === 2) {
        const parentPath = path.startsWith('/artworks/') ? '/artworks'
            : path.startsWith('/artists/') ? '/artists'
                : path.startsWith('/collections/') ? '/collections' : null;
        if (parentPath) items.push({ label: t(labels[0]), to: parentPath });
        items.push({ label: t(labels[1]) });
        return items;
    }
    items.push({ label: t(labels[0]) });
    return items;
}
