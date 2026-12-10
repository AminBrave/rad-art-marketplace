/**
 * Stable, semantic translation resources.
 * Keep keys locale-independent and use named {{placeholders}} for dynamic values.
 */
export const messages = {
    fa: {
        common: {
            brand: { name: 'ردّمن', tagline: 'هنر، هنرمندان و ارتباط' },
            actions: {
                save: 'ذخیره',
                cancel: 'لغو',
                close: 'بستن',
                back: 'بازگشت',
                next: 'بعدی',
                previous: 'قبلی',
                search: 'جست‌وجو',
                clear: 'پاک‌کردن',
                retry: 'تلاش دوباره',
                loading: 'در حال بارگذاری…',
            },
            status: {
                success: 'عملیات با موفقیت انجام شد.',
                error: 'خطایی رخ داد. دوباره تلاش کنید.',
                empty: 'موردی برای نمایش وجود ندارد.',
            },
            pagination: {
                page: 'صفحه {{current}} از {{total}}',
                items: { one: '{{count}} مورد', other: '{{count}} مورد' },
            },
        },
        navigation: {
            home: 'خانه',
            gallery: 'گالری',
            artists: 'هنرمندان',
            collections: 'مجموعه‌ها',
            messages: 'پیام‌ها',
            account: 'حساب کاربری',
            settings: 'تنظیمات',
            mainLabel: 'ناوبری اصلی',
            mobileLabel: 'ناوبری موبایل',
        },
        messaging: {
            title: 'پیام‌ها',
            send: 'ارسال پیام',
            sendMessage: 'ارسال پیام',
            newMessage: 'پیام جدید',
            unread: { one: '{{count}} پیام خوانده‌نشده', other: '{{count}} پیام خوانده‌نشده' },
            empty: 'هنوز گفت‌وگویی ندارید.',
            composerPlaceholder: 'پیام خود را بنویسید…',
        },
        validation: {
            required: 'تکمیل این فیلد الزامی است.',
            invalidEmail: 'نشانی ایمیل معتبر نیست.',
            passwordMismatch: 'گذرواژه‌ها یکسان نیستند.',
        },
    },
    en: {
        common: {
            brand: { name: 'Rademan', tagline: 'Art, artists, and connection' },
            actions: {
                save: 'Save',
                cancel: 'Cancel',
                close: 'Close',
                back: 'Back',
                next: 'Next',
                previous: 'Previous',
                search: 'Search',
                clear: 'Clear',
                retry: 'Try again',
                loading: 'Loading…',
            },
            status: {
                success: 'Completed successfully.',
                error: 'Something went wrong. Please try again.',
                empty: 'Nothing to display yet.',
            },
            pagination: {
                page: 'Page {{current}} of {{total}}',
                items: { one: '{{count}} item', other: '{{count}} items' },
            },
        },
        navigation: {
            home: 'Home',
            gallery: 'Gallery',
            artists: 'Artists',
            collections: 'Collections',
            messages: 'Messages',
            account: 'Account',
            settings: 'Settings',
            mainLabel: 'Main navigation',
            mobileLabel: 'Mobile navigation',
        },
        messaging: {
            title: 'Messages',
            send: 'Send',
            sendMessage: 'Send message',
            newMessage: 'New message',
            unread: { one: '{{count}} unread message', other: '{{count}} unread messages' },
            empty: 'You do not have any conversations yet.',
            composerPlaceholder: 'Write a message…',
        },
        validation: {
            required: 'This field is required.',
            invalidEmail: 'Enter a valid email address.',
            passwordMismatch: 'Passwords do not match.',
        },
    },
};
