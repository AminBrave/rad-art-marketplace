/**
 * Stable, semantic translation resources.
 * Keep keys locale-independent and use named {{placeholders}} for dynamic values.
 */
export const messages = {
    fa: {
        common: {
            brand: { name: 'ردّمن', tagline: 'هنر، هنرمندان و ارتباط', descriptor: 'ردّمن — گالری هنر مستقل معاصر' },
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
            brand: { name: 'Rademan', tagline: 'Art, artists, and connection', descriptor: 'Rademan — Contemporary independent art gallery' },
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

Object.assign(messages.fa, {
    "home": {
        "aboutDescription": "ردّمن فضایی برای مکث، کشف آثار هنری مستقل، شناخت هنرمندان و شکل‌گرفتن گفت‌وگوهایی تازه درباره هنر است.",
        "featuredOnBrand": "در ردّمن",
        "artistFallback": "هنرمند ردّمن",
        "discoverHeading": "چطور در ردّمن کشف کنیم",
        "artistIntro": "با هنرمندانی آشنا شوید که پروفایل عمومی خود را در ردّمن منتشر کرده‌اند.",
        "collectionFallback": "انتخابی از آثار تأییدشده ردّمن"
    },
    "settings": {
        "appearanceDescription": "ظاهر ردّمن را با نور محیط یا ترجیح خود هماهنگ کنید."
    },
    "collections": {
        "pageDescription": "روایت‌های موضوعی و انتخاب‌های هنری ردّمن؛ هر مجموعه مسیری تازه برای کشف آثار است."
    }
});
Object.assign(messages.en, {
    "home": {
        "aboutDescription": "Rademan is a place to pause, discover independent art, meet artists, and start new conversations about art.",
        "featuredOnBrand": "Featured on Rademan",
        "artistFallback": "Rademan artist",
        "discoverHeading": "How to discover on Rademan",
        "artistIntro": "Meet artists who have published a public profile on Rademan.",
        "collectionFallback": "A selection of approved Rademan artworks"
    },
    "settings": {
        "appearanceDescription": "Adjust the Rademan interface to your surroundings or personal preference."
    },
    "collections": {
        "pageDescription": "Thematic stories and artistic selections from Rademan; each collection offers a new path to discover art."
    }
});
