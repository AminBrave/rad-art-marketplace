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

Object.assign(messages.fa.artists ??= {}, {
    "discoverAnArtist": "هنرمند را کشف کنید.",
    "meetIndependentArtistsExploreTheirPerspectivesAnd": "با هنرمندان مستقل آشنا شوید؛ از نگاه و مسیر هنری آن‌ها بخوانید و مجموعه آثار تأییدشده‌شان را ببینید.",
    "searchArtists": "جست‌وجوی هنرمند",
    "artistNameOrCity": "نام هنرمند یا شهر…",
    "searchResults": "نتایج جست‌وجو",
    "creativeVoices": "چهره‌های خلاق",
    "loadingArtists": "در حال دریافت هنرمندان…",
    "artist": "هنرمند",
    "updating": "در حال به‌روزرسانی…",
    "couldNotLoadArtists": "دریافت فهرست هنرمندان ممکن نشد",
    "pleaseTryAgain": "لطفاً دوباره تلاش کنید.",
    "noArtistsFound": "هنرمندی پیدا نشد",
    "tryAnotherNameOrCity": "نام یا شهر دیگری را جست‌وجو کنید.",
    "artistPagination": "صفحه‌بندی هنرمندان",
    "previous": "قبلی",
    "next": "بعدی",
    "artistProfile": "پروفایل هنرمند",
    "artistProfileImage": "تصویر نمایه هنرمند",
    "yourProfile": "پروفایل شما",
    "artwork": "اثر",
    "followers": "دنبال‌کننده",
    "following": "دنبال می‌کنید",
    "follow": "دنبال کردن",
    "website": "وب‌سایت",
    "instagram": "اینستاگرام",
    "sendMessage": "ارسال پیام",
    "signInToConnect": "ورود برای ارتباط",
    "couldNotUpdateTheFollowStatusPleaseTryAgain": "به‌روزرسانی دنبال‌کردن هنرمند انجام نشد. دوباره تلاش کنید.",
    "approvedArtworks": "آثار تأییدشده",
    "exploreThisArtistSPublicWorksAndLatestCreative": "نگاهی به آثار عمومی و تازه‌ترین تجربه‌های هنری این هنرمند.",
    "filterArtworksByCategory": "فیلتر آثار بر اساس دسته",
    "allCategories": "همه دسته‌ها",
    "thisArtistSApprovedArtworksWillAppearHere": "آثار تأییدشده این هنرمند در این بخش نمایش داده می‌شوند.",
    "couldNotLoadMoreArtworks": "دریافت آثار بیشتر ناموفق بود",
    "couldNotLoadMoreArtworksPleaseTryAgain": "دریافت آثار بیشتر انجام نشد. دوباره تلاش کنید.",
    "loading": "در حال دریافت…",
    "showMoreArtworks": "نمایش آثار بیشتر",
    "thisProfileDoesNotExistOrIsNotPubliclyAvailabl": "این پروفایل وجود ندارد یا نمایش عمومی آن غیرفعال شده است.",
    "couldNotConnectToTheServer": "ارتباط با سرور برقرار نشد.",
    "tryAgain": "تلاش دوباره"
});
Object.assign(messages.en.artists ??= {}, {
    "discoverAnArtist": "Discover an artist.",
    "meetIndependentArtistsExploreTheirPerspectivesAnd": "Meet independent artists, explore their perspectives and creative journeys, and view their approved portfolios.",
    "searchArtists": "Search artists",
    "artistNameOrCity": "Artist name or city…",
    "searchResults": "Search results",
    "creativeVoices": "Creative voices",
    "loadingArtists": "Loading artists…",
    "artist": "Artist",
    "updating": "Updating…",
    "couldNotLoadArtists": "Could not load artists",
    "pleaseTryAgain": "Please try again.",
    "noArtistsFound": "No artists found",
    "tryAnotherNameOrCity": "Try another name or city.",
    "artistPagination": "Artist pagination",
    "previous": "Previous",
    "next": "Next",
    "artistProfile": "Artist profile",
    "artistProfileImage": "Artist profile image",
    "yourProfile": "Your profile",
    "artwork": "artwork",
    "followers": "Followers",
    "following": "Following",
    "follow": "Follow",
    "website": "Website",
    "instagram": "Instagram",
    "sendMessage": "Send message",
    "signInToConnect": "Sign in to connect",
    "couldNotUpdateTheFollowStatusPleaseTryAgain": "Could not update the follow status. Please try again.",
    "approvedArtworks": "Approved artworks",
    "exploreThisArtistSPublicWorksAndLatestCreative": "Explore this artist’s public works and latest creative projects.",
    "filterArtworksByCategory": "Filter artworks by category",
    "allCategories": "All categories",
    "thisArtistSApprovedArtworksWillAppearHere": "This artist’s approved artworks will appear here.",
    "couldNotLoadMoreArtworks": "Could not load more artworks",
    "couldNotLoadMoreArtworksPleaseTryAgain": "Could not load more artworks. Please try again.",
    "loading": "Loading…",
    "showMoreArtworks": "Show more artworks",
    "thisProfileDoesNotExistOrIsNotPubliclyAvailabl": "This profile does not exist or is not publicly available.",
    "couldNotConnectToTheServer": "Could not connect to the server.",
    "tryAgain": "Try again"
});

Object.assign(messages.fa.artworks ??= {}, {
    "newest": "جدیدترین",
    "focusedSearch": "جست‌وجوی هدفمند",
    "searchArtworksAndArtists": "جست‌وجو در آثار و هنرمندان",
    "titleDescriptionMediumOrArtist": "عنوان، توضیحات، تکنیک یا نام هنرمند…",
    "label": "دسته‌بندی",
    "filterByCategory": "فیلتر دسته‌بندی",
    "allCategories": "همه دسته‌ها",
    "filterByMedium": "فیلتر تکنیک و مواد",
    "allMedia": "همه تکنیک‌ها",
    "filterByAvailability": "فیلتر وضعیت اثر",
    "allStatuses": "همه وضعیت‌ها",
    "sortArtworks": "مرتب‌سازی آثار",
    "someFilterOptionsCouldNotBeLoadedYouCanStillS": "برخی گزینه‌های فیلتر بارگذاری نشدند؛ می‌توانید با جست‌وجو و دسته‌بندی ادامه دهید.",
    "preparingFilterOptions": "در حال آماده‌سازی گزینه‌های فیلتر…",
    "yourSelection": "انتخاب شما:",
    "activeFilters": "معیارهای فعال",
    "artworkGallery": "گالری آثار",
    "exploreApprovedArtworksAndRefineYourSearchByCat": "در میان آثار تأییدشده هنرمندان جست‌وجو کنید؛ بر اساس دسته، تکنیک و وضعیت اثر مسیر کشف خود را دقیق‌تر کنید.",
    "filterAndSortArtworks": "فیلتر و مرتب‌سازی آثار",
    "clearFilters": "پاک‌کردن فیلترها",
    "loadingArtworks": "در حال بارگذاری آثار…",
    "artwork": "اثر",
    "showingPublicAndApprovedArtworks": "نمایش آثار عمومی و تأییدشده",
    "couldNotLoadTheGallery": "دریافت گالری با خطا روبه‌رو شد",
    "checkYourConnectionAndTryAgain": "اتصال را بررسی کنید و دوباره تلاش کنید.",
    "noArtworksMatchTheseFilters": "اثری با این مشخصات پیدا نشد",
    "changeYourSearchOrFilterOptions": "عبارت جست‌وجو یا گزینه‌های فیلتر را تغییر دهید.",
    "couldNotLoadMoreArtworks": "دریافت آثار بیشتر انجام نشد.",
    "loadMoreArtworks": "بارگذاری آثار بیشتر",
    "askArtist": "قابل استعلام از هنرمند",
    "sold": "فروخته‌شده",
    "notForSale": "برای فروش نیست",
    "statusNotSpecified": "وضعیت اعلام نشده",
    "couldNotConnectToTheServer": "ارتباط با سرور برقرار نشد.",
    "tryAgain": "تلاش دوباره",
    "backToGallery": "بازگشت به گالری",
    "theArtworkImageIsShownAtItsOriginalAspectRatio": "تصویر اثر با حفظ نسبت و جزئیات اصلی نمایش داده شده است.",
    "artworkDetails": "پرونده اثر",
    "artworkCity": "شهر محل اثر",
    "mediumMaterials": "تکنیک / متریال",
    "dimensions": "ابعاد",
    "yearCreated": "سال خلق اثر",
    "price": "قیمت",
    "status": "وضعیت",
    "messageTheArtistAboutThisArtwork": "پیام مستقیم درباره این اثر",
    "signInToSendADirectMessage": "برای ارسال پیام مستقیم وارد شوید",
    "directMessagesAreAvailableFromBuyerAccounts": "ارسال پیام مستقیم از حساب خریدار امکان‌پذیر است.",
    "continueExploring": "ادامه مسیر کشف",
    "relatedArtworks": "آثار مرتبط",
    "moreFromThisCategoryOrArtist": "آثاری از همین دسته یا همین هنرمند",
    "viewAllArtworks": "مشاهده همه آثار",
    "backToRademan": "بازگشت به ردّمن",
    "loadingArtwork": "در حال دریافت اثر…",
    "artworkUnavailable": "اثر در دسترس نیست",
    "thisArtworkDoesNotExistOrHasNotBeenApprovedFo": "این اثر وجود ندارد یا هنوز برای نمایش عمومی تأیید نشده است.",
    "viewArtistProfile": "مشاهده پروفایل هنرمند:",
    "signInOrRegisterToContactTheArtist": "برای تماس با هنرمند وارد شوید یا ثبت‌نام کنید",
    "rademanCatalogue": "کاتالوگ ردّمن",
    "selectedArtworksByArtists": "آثار منتخب هنرمندان",
    "artworksReviewedAndApprovedForPublicDisplay": "آثاری که بررسی و برای نمایش عمومی تأیید شده‌اند.",
    "searchArtworks": "جست‌وجو در آثار",
    "searchByTitleOrMedium": "جست‌وجوی عنوان یا تکنیک…",
    "search": "جست‌وجو",
    "couldNotLoadTheCatalogue": "دریافت کاتالوگ با خطا روبه‌رو شد.",
    "noArtworksHaveBeenSubmittedInThisCategoryYet": "هنوز اثری برای نمایش در این دسته‌بندی ثبت نشده است.",
    "thisAccountCannotManageArtworks": "این حساب اجازه مدیریت آثار را ندارد.",
    "couldNotLoadCategories": "دریافت دسته‌بندی‌ها انجام نشد.",
    "completeYourArtistProfileFirst": "ابتدا پروفایل هنرمند را تکمیل کنید",
    "saveYourProfileDisplayNameBeforeSubmittingAndMa": "برای ثبت و مدیریت اثر، نام نمایشی پروفایل خود را ذخیره کنید.",
    "completeProfile": "تکمیل پروفایل",
    "onlyJpgPngOrWebpFilesAreAccepted": "فقط فایل JPG، PNG یا WebP پذیرفته می‌شود.",
    "imageSizeMustNotExceed5Mb": "حجم تصویر نباید بیشتر از ۵ مگابایت باشد.",
    "imageDimensionsMustNotExceed60006000PixelsChoos": "ابعاد تصویر نباید از ۶۰۰۰ × ۶۰۰۰ پیکسل بیشتر باشد. تصویر کوچک‌تری انتخاب کنید.",
    "couldNotReadTheImageChooseAnotherValidJpgPngO": "خواندن تصویر ممکن نشد. فایل سالم JPG، PNG یا WebP دیگری انتخاب کنید.",
    "pleaseCorrectTheHighlightedErrors": "لطفاً خطاهای مشخص‌شده را اصلاح کنید.",
    "theServerDidNotAuthorizeThisAction": "سرور اجازه انجام این عملیات را نداد.",
    "couldNotSaveTheArtworkYourFormDataHasBeenPres": "ذخیره اثر انجام نشد. اطلاعات فرم حفظ شده است؛ دوباره تلاش کنید.",
    "artworkManagement": "مدیریت آثار",
    "newAndEditedArtworksAreResubmittedForAdministrat": "آثار جدید و ویرایش‌شده پس از ثبت دوباره برای بررسی مدیر ارسال می‌شوند. فقط آثار تأییدشده در گالری عمومی نمایش داده می‌شوند.",
    "editArtwork": "ویرایش اثر",
    "createArtwork": "ثبت اثر جدید",
    "requiredFieldsAreMarkedWith": "فیلدهای الزامی با علامت * مشخص شده‌اند.",
    "cancelEditing": "انصراف از ویرایش",
    "artworkTitle": "عنوان اثر",
    "artworkTitleEnglish": "عنوان اثر به انگلیسی",
    "chooseACategory": "انتخاب دسته‌بندی",
    "eGOilPaintWatercolour": "مثلاً رنگ روغن، آبرنگ…",
    "eG5070Cm": "مثلاً ۵۰ × ۷۰ سانتی‌متر",
    "priceIrr": "قیمت (ریال)",
    "availability": "وضعیت دسترس‌پذیری",
    "available": "موجود",
    "artworkDescription": "توضیحات اثر",
    "artworkDescriptionEnglish": "توضیحات اثر به انگلیسی",
    "artworkCityEnglish": "شهر محل اثر به انگلیسی",
    "artworkImage": "تصویر اثر",
    "optionalToReplaceTheImage": "(اختیاری؛ برای جایگزینی تصویر)",
    "jpgJpegPngOrWebpUpTo5MbAnd60006000PixelsIm": "JPG، JPEG، PNG یا WebP؛ حداکثر ۵ مگابایت و ۶۰۰۰ × ۶۰۰۰ پیکسل. ابعاد تصویر پیش از ارسال بررسی می‌شود.",
    "selectedImagePreview": "پیش‌نمایش تصویر انتخاب‌شده",
    "saveAndResubmitForReview": "ذخیره و ارسال دوباره برای بررسی",
    "submitArtworkForReview": "ثبت اثر برای بررسی",
    "yourSubmittedArtworks": "آثار ثبت‌شده شما",
    "refresh": "بروزرسانی",
    "couldNotLoadArtworks": "دریافت آثار ناموفق بود",
    "youHaveNotSubmittedAnyArtworksYet": "هنوز اثری ثبت نکرده‌اید",
    "useTheFormAboveToSubmitYourFirstArtworkForRev": "با فرم بالا اولین اثر خود را برای بررسی ارسال کنید.",
    "administratorFeedback": "بازخورد مدیر",
    "submittedArtworkPages": "صفحه‌بندی آثار ثبت‌شده",
    "previous": "قبلی",
    "next": "بعدی"
});
Object.assign(messages.en.artworks ??= {}, {
    "newest": "Newest",
    "focusedSearch": "Focused search",
    "searchArtworksAndArtists": "Search artworks and artists",
    "titleDescriptionMediumOrArtist": "Title, description, medium, or artist…",
    "label": "Category",
    "filterByCategory": "Filter by category",
    "allCategories": "All categories",
    "filterByMedium": "Filter by medium",
    "allMedia": "All media",
    "filterByAvailability": "Filter by availability",
    "allStatuses": "All statuses",
    "sortArtworks": "Sort artworks",
    "someFilterOptionsCouldNotBeLoadedYouCanStillS": "Some filter options could not be loaded. You can still search and browse by category.",
    "preparingFilterOptions": "Preparing filter options…",
    "yourSelection": "Your selection:",
    "activeFilters": "Active filters",
    "artworkGallery": "Artwork gallery",
    "exploreApprovedArtworksAndRefineYourSearchByCat": "Explore approved artworks and refine your search by category, medium, and availability.",
    "filterAndSortArtworks": "Filter and sort artworks",
    "clearFilters": "Clear filters",
    "loadingArtworks": "Loading artworks…",
    "artwork": "artwork",
    "showingPublicAndApprovedArtworks": "Showing public and approved artworks",
    "couldNotLoadTheGallery": "Could not load the gallery",
    "checkYourConnectionAndTryAgain": "Check your connection and try again.",
    "noArtworksMatchTheseFilters": "No artworks match these filters",
    "changeYourSearchOrFilterOptions": "Change your search or filter options.",
    "couldNotLoadMoreArtworks": "Could not load more artworks.",
    "loadMoreArtworks": "Load more artworks",
    "askArtist": "Ask artist",
    "sold": "Sold",
    "notForSale": "Not for sale",
    "statusNotSpecified": "Status not specified",
    "couldNotConnectToTheServer": "Could not connect to the server.",
    "tryAgain": "Try again",
    "backToGallery": "Back to gallery",
    "theArtworkImageIsShownAtItsOriginalAspectRatio": "The artwork image is shown at its original aspect ratio and with its details preserved.",
    "artworkDetails": "Artwork details",
    "artworkCity": "Artwork city",
    "mediumMaterials": "Medium / materials",
    "dimensions": "Dimensions",
    "yearCreated": "Year created",
    "price": "Price",
    "status": "Status",
    "messageTheArtistAboutThisArtwork": "Message the artist about this artwork",
    "signInToSendADirectMessage": "Sign in to send a direct message",
    "directMessagesAreAvailableFromBuyerAccounts": "Direct messages are available from buyer accounts.",
    "continueExploring": "Continue exploring",
    "relatedArtworks": "Related artworks",
    "moreFromThisCategoryOrArtist": "More from this category or artist",
    "viewAllArtworks": "View all artworks",
    "backToRademan": "Back to Rademan",
    "loadingArtwork": "Loading artwork…",
    "artworkUnavailable": "Artwork unavailable",
    "thisArtworkDoesNotExistOrHasNotBeenApprovedFo": "This artwork does not exist or has not been approved for public display.",
    "viewArtistProfile": "View artist profile: ",
    "signInOrRegisterToContactTheArtist": "Sign in or register to contact the artist",
    "rademanCatalogue": "Rademan catalogue",
    "selectedArtworksByArtists": "Selected artworks by artists",
    "artworksReviewedAndApprovedForPublicDisplay": "Artworks reviewed and approved for public display.",
    "searchArtworks": "Search artworks",
    "searchByTitleOrMedium": "Search by title or medium…",
    "search": "Search",
    "couldNotLoadTheCatalogue": "Could not load the catalogue.",
    "noArtworksHaveBeenSubmittedInThisCategoryYet": "No artworks have been submitted in this category yet.",
    "thisAccountCannotManageArtworks": "This account cannot manage artworks.",
    "couldNotLoadCategories": "Could not load categories.",
    "completeYourArtistProfileFirst": "Complete your artist profile first",
    "saveYourProfileDisplayNameBeforeSubmittingAndMa": "Save your profile display name before submitting and managing artworks.",
    "completeProfile": "Complete profile",
    "onlyJpgPngOrWebpFilesAreAccepted": "Only JPG, PNG, or WebP files are accepted.",
    "imageSizeMustNotExceed5Mb": "Image size must not exceed 5 MB.",
    "imageDimensionsMustNotExceed60006000PixelsChoos": "Image dimensions must not exceed 6000 × 6000 pixels. Choose a smaller image.",
    "couldNotReadTheImageChooseAnotherValidJpgPngO": "Could not read the image. Choose another valid JPG, PNG, or WebP file.",
    "pleaseCorrectTheHighlightedErrors": "Please correct the highlighted errors.",
    "theServerDidNotAuthorizeThisAction": "The server did not authorize this action.",
    "couldNotSaveTheArtworkYourFormDataHasBeenPres": "Could not save the artwork. Your form data has been preserved; please try again.",
    "artworkManagement": "Artwork management",
    "newAndEditedArtworksAreResubmittedForAdministrat": "New and edited artworks are resubmitted for administrator review. Only approved artworks appear in the public gallery.",
    "editArtwork": "Edit artwork",
    "createArtwork": "Create artwork",
    "requiredFieldsAreMarkedWith": "Required fields are marked with *.",
    "cancelEditing": "Cancel editing",
    "artworkTitle": "Artwork title",
    "artworkTitleEnglish": "Artwork title (English)",
    "chooseACategory": "Choose a category",
    "eGOilPaintWatercolour": "e.g. oil paint, watercolour…",
    "eG5070Cm": "e.g. 50 × 70 cm",
    "priceIrr": "Price (IRR)",
    "availability": "Availability",
    "available": "Available",
    "artworkDescription": "Artwork description",
    "artworkDescriptionEnglish": "Artwork description (English)",
    "artworkCityEnglish": "Artwork city (English)",
    "artworkImage": "Artwork image",
    "optionalToReplaceTheImage": "(optional; to replace the image)",
    "jpgJpegPngOrWebpUpTo5MbAnd60006000PixelsIm": "JPG, JPEG, PNG, or WebP; up to 5 MB and 6000 × 6000 pixels. Image dimensions are checked before upload.",
    "selectedImagePreview": "Selected image preview",
    "saveAndResubmitForReview": "Save and resubmit for review",
    "submitArtworkForReview": "Submit artwork for review",
    "yourSubmittedArtworks": "Your submitted artworks",
    "refresh": "Refresh",
    "couldNotLoadArtworks": "Could not load artworks",
    "youHaveNotSubmittedAnyArtworksYet": "You have not submitted any artworks yet",
    "useTheFormAboveToSubmitYourFirstArtworkForRev": "Use the form above to submit your first artwork for review.",
    "administratorFeedback": "Administrator feedback",
    "submittedArtworkPages": "Submitted artwork pages",
    "previous": "Previous",
    "next": "Next"
});

Object.assign(messages.fa.buyer ??= {}, {
    "discoverArtYouLoveAndContinueTheConversation": "هنر مورد علاقه‌تان را کشف کنید و گفت‌وگو را ادامه دهید.",
    "exploreIndependentArtworksAndArtistsAndKeepYour": "از میان آثار و هنرمندان مستقل جست‌وجو کنید و گفت‌وگوهای مستقیم خود را با هنرمندان در یک فضای منظم دنبال کنید.",
    "exploreArtworks": "کشف آثار هنری",
    "meetTheArtists": "آشنایی با هنرمندان",
    "yourConnections": "ارتباط‌های شما",
    "directMessages": "پیام‌های مستقیم",
    "keepTrackOfConversationsRepliesAndAttachmentsIn": "گفت‌وگوها، پاسخ‌ها و پیوست‌های خود را از یک صندوق پیام پیگیری کنید. برای شروع گفت‌وگو، از صفحه یک اثر یا پروفایل هنرمند اقدام کنید.",
    "openInbox": "ورود به صندوق پیام",
    "whereToBegin": "از کجا شروع کنید؟",
    "goToGallery": "رفتن به گالری",
    "01Discover": "۰۱ / کشف",
    "exploreArtworksAndStyles": "آثار و سبک‌ها را ببینید",
    "browseTheGalleryAndReadTheDetailsOfEachArtwork": "در گالری جست‌وجو کنید و جزئیات هر اثر را بخوانید.",
    "02Connect": "۰۲ / ارتباط",
    "messageAnArtist": "به هنرمند پیام بدهید",
    "startADirectConversationFromAnArtworkPageOrAn": "از صفحه اثر یا پروفایل عمومی هنرمند، گفت‌وگوی مستقیم را آغاز کنید.",
    "03Continue": "۰۳ / ادامه",
    "continueTheConversation": "گفت‌وگو را پیگیری کنید",
    "followNewRepliesAndAttachmentsInYourInbox": "پاسخ‌ها و پیوست‌های جدید را در صندوق پیام‌ها دنبال کنید."
});
Object.assign(messages.en.buyer ??= {}, {
    "discoverArtYouLoveAndContinueTheConversation": "Discover art you love and continue the conversation.",
    "exploreIndependentArtworksAndArtistsAndKeepYour": "Explore independent artworks and artists, and keep your conversations organized in one place.",
    "exploreArtworks": "Explore artworks",
    "meetTheArtists": "Meet the artists",
    "yourConnections": "Your connections",
    "directMessages": "Direct messages",
    "keepTrackOfConversationsRepliesAndAttachmentsIn": "Keep track of conversations, replies, and attachments in one inbox. Start a conversation from an artwork or an artist profile.",
    "openInbox": "Open inbox",
    "whereToBegin": "Where to begin?",
    "goToGallery": "Go to gallery",
    "01Discover": "01 / Discover",
    "exploreArtworksAndStyles": "Explore artworks and styles",
    "browseTheGalleryAndReadTheDetailsOfEachArtwork": "Browse the gallery and read the details of each artwork.",
    "02Connect": "02 / Connect",
    "messageAnArtist": "Message an artist",
    "startADirectConversationFromAnArtworkPageOrAn": "Start a direct conversation from an artwork page or an artist’s public profile.",
    "03Continue": "03 / Continue",
    "continueTheConversation": "Continue the conversation",
    "followNewRepliesAndAttachmentsInYourInbox": "Follow new replies and attachments in your inbox."
});

Object.assign(messages.fa.artist ??= {}, {
    "chooseAJpgPngOrWebpImageUpTo2Mb": "تصویر باید JPG، PNG یا WebP و حداکثر ۲ مگابایت باشد.",
    "pleaseReviewTheFormErrors": "لطفاً خطاهای فرم را بررسی کنید.",
    "thisActionWasNotAuthorizedByTheServer": "این عملیات از سمت سرور مجاز شناخته نشد.",
    "couldNotSaveProfilePleaseTryAgain": "ذخیره پروفایل انجام نشد. دوباره تلاش کنید.",
    "artistProfile": "پروفایل هنرمند",
    "manageYourIntroductionAndPublicProfileVisibility": "اطلاعات معرفی و وضعیت نمایش عمومی پروفایل خود را مدیریت کنید.",
    "artistProfileImage": "تصویر نمایه هنرمند",
    "jpgPngOrWebpUpTo2MbThisImageAppearsOnYourP": "JPG، PNG یا WebP؛ حداکثر ۲ مگابایت. تصویر در پروفایل عمومی شما نمایش داده می‌شود.",
    "displayName": "نام نمایشی",
    "artistNameEnglish": "نام هنری به انگلیسی",
    "aboutTheArtist": "درباره هنرمند",
    "artistBioEnglish": "درباره هنرمند به انگلیسی",
    "city": "شهر",
    "cityEnglish": "شهر به انگلیسی",
    "instagramHandle": "شناسه اینستاگرام",
    "website": "وب‌سایت",
    "makeProfilePublic": "نمایش عمومی پروفایل",
    "saving": "در حال ذخیره…",
    "saveProfile": "ذخیره پروفایل",
    "thisPreviewIsVisibleOnlyToYouAndAuthorizedAdmi": "این پیش‌نمایش فقط برای شما و مدیران مجاز قابل مشاهده است؛ بازدیدکنندگان عمومی به پروفایل خصوصی دسترسی ندارند.",
    "of2000CharactersUsedForYourArtistBio": "از ۲۰۰۰ نویسه برای معرفی هنری استفاده شده است."
});
Object.assign(messages.en.artist ??= {}, {
    "chooseAJpgPngOrWebpImageUpTo2Mb": "Choose a JPG, PNG, or WebP image up to 2 MB.",
    "pleaseReviewTheFormErrors": "Please review the form errors.",
    "thisActionWasNotAuthorizedByTheServer": "This action was not authorized by the server.",
    "couldNotSaveProfilePleaseTryAgain": "Could not save profile. Please try again.",
    "artistProfile": "Artist profile",
    "manageYourIntroductionAndPublicProfileVisibility": "Manage your introduction and public profile visibility.",
    "artistProfileImage": "Artist profile image",
    "jpgPngOrWebpUpTo2MbThisImageAppearsOnYourP": "JPG, PNG, or WebP; up to 2 MB. This image appears on your public profile.",
    "displayName": "Display name",
    "artistNameEnglish": "Artist name (English)",
    "aboutTheArtist": "About the artist",
    "artistBioEnglish": "Artist bio (English)",
    "city": "City",
    "cityEnglish": "City (English)",
    "instagramHandle": "Instagram handle",
    "website": "Website",
    "makeProfilePublic": "Make profile public",
    "saving": "Saving…",
    "saveProfile": "Save profile",
    "thisPreviewIsVisibleOnlyToYouAndAuthorizedAdmi": "This preview is visible only to you and authorized administrators. Public visitors cannot access a private profile.",
    "of2000CharactersUsedForYourArtistBio": "of 2,000 characters used for your artist bio."
});

Object.assign(messages.fa.public ??= {}, {
    "couldNotLoadArtworkStatistics": "آمار آثار دریافت نشد.",
    "welcome": "خوش آمدید، ",
    "trackYourArtworksAndConversationsAtAGlance": "وضعیت آثار و ارتباط‌های خود را در یک نگاه دنبال کنید.",
    "profilePreview": "پیش‌نمایش پروفایل",
    "completeProfile": "تکمیل پروفایل",
    "artworkManagement": "مدیریت آثار",
    "couldNotLoadProfile": "پروفایل دریافت نشد",
    "artistProfileStatus": "وضعیت پروفایل هنرمند",
    "artistProfile": "پروفایل هنرمند",
    "yourArtistProfileIsIncomplete": "پروفایل هنری شما کامل نیست",
    "public": "عمومی",
    "private": "خصوصی",
    "yourProfileIsVisibleToVisitors": "پروفایل شما برای بازدیدکنندگان قابل مشاهده است.",
    "completeYourProfessionalDetailsSoVisitorsCanLear": "اطلاعات حرفه‌ای خود را تکمیل کنید تا مخاطبان با مسیر هنری شما آشنا شوند.",
    "publicPreview": "پیش‌نمایش عمومی",
    "editProfile": "ویرایش پروفایل",
    "profileCompletion": "تکمیل فیلدهای پروفایل",
    "edit": "ویرایش",
    "complete": "تکمیل",
    "artworkStatistics": "آمار آثار",
    "totalArtworks": "مجموع آثار",
    "allSubmittedArtworks": "تمام آثار ثبت‌شده",
    "published": "منتشرشده",
    "visibleInTheGallery": "قابل مشاهده در گالری",
    "awaitingReview": "در انتظار بررسی",
    "awaitingPublishingDecision": "نیازمند تصمیم انتشار",
    "someInformationCouldNotBeLoaded": "بخشی از اطلاعات بارگذاری نشد",
    "recentArtworks": "آخرین آثار",
    "allArtworks": "همه آثار",
    "noArtworksSubmittedYet": "هنوز اثری ثبت نشده",
    "submitYourFirstArtworkForReview": "اولین اثر خود را ثبت کنید تا برای بررسی ارسال شود.",
    "submitYourFirstArtwork": "ثبت اولین اثر",
    "quickAccess": "دسترسی سریع",
    "directMessages": "پیام‌های مستقیم",
    "conversationsWithBuyers": "گفت‌وگو با خریداران",
    "yourDetailsAndArtistStatement": "اطلاعات و معرفی هنری",
    "settings": "تنظیمات",
    "themeAndNotifications": "پوسته و اعلان‌ها",
    "viewGallery": "مشاهده گالری",
    "artists": "هنرمندان"
});
Object.assign(messages.en.public ??= {}, {
    "couldNotLoadArtworkStatistics": "Could not load artwork statistics.",
    "welcome": "Welcome, ",
    "trackYourArtworksAndConversationsAtAGlance": "Track your artworks and conversations at a glance.",
    "profilePreview": "Profile preview",
    "completeProfile": "Complete profile",
    "artworkManagement": "Artwork management",
    "couldNotLoadProfile": "Could not load profile",
    "artistProfileStatus": "Artist profile status",
    "artistProfile": "Artist profile",
    "yourArtistProfileIsIncomplete": "Your artist profile is incomplete",
    "public": "Public",
    "private": "Private",
    "yourProfileIsVisibleToVisitors": "Your profile is visible to visitors.",
    "completeYourProfessionalDetailsSoVisitorsCanLear": "Complete your professional details so visitors can learn about your artistic practice.",
    "publicPreview": "Public preview",
    "editProfile": "Edit profile",
    "profileCompletion": "Profile completion",
    "edit": "Edit",
    "complete": "Complete",
    "artworkStatistics": "Artwork statistics",
    "totalArtworks": "Total artworks",
    "allSubmittedArtworks": "All submitted artworks",
    "published": "Published",
    "visibleInTheGallery": "Visible in the gallery",
    "awaitingReview": "Awaiting review",
    "awaitingPublishingDecision": "Awaiting publishing decision",
    "someInformationCouldNotBeLoaded": "Some information could not be loaded",
    "recentArtworks": "Recent artworks",
    "allArtworks": "All artworks",
    "noArtworksSubmittedYet": "No artworks submitted yet",
    "submitYourFirstArtworkForReview": "Submit your first artwork for review.",
    "submitYourFirstArtwork": "Submit your first artwork",
    "quickAccess": "Quick access",
    "directMessages": "Direct messages",
    "conversationsWithBuyers": "Conversations with buyers",
    "yourDetailsAndArtistStatement": "Your details and artist statement",
    "settings": "Settings",
    "themeAndNotifications": "Theme and notifications",
    "viewGallery": "View gallery",
    "artists": "Artists"
});

Object.assign(messages.fa.home ??= {}, {
    "contemporaryIndependentArtGallery": "گالری هنر مستقل معاصر",
    "contemporaryArtIndependentPerspectives": "هنر معاصر، از نگاه مستقل",
    "everyArtwork": "هر اثر،",
    "theBeginningOfANewPerspective": "آغاز یک نگاه تازه.",
    "exploreTheGallery": "ورود به گالری آثار",
    "meetTheArtists": "آشنایی با هنرمندان",
    "publicPagesFeatureApprovedArtworksAndPublicArtis": "نمایش عمومی به آثار تأییدشده و پروفایل‌های عمومی محدود است.",
    "newInTheGallery": "تازه در گالری",
    "viewArtwork": "مشاهده اثر",
    "viewAllArtworks": "دیدن همه آثار",
    "couldNotLoadGalleryContent": "دریافت محتوای گالری ممکن نشد",
    "pleaseTryAgain": "برای دریافت دوباره تلاش کنید.",
    "noOtherArtworksToShowYet": "هنوز اثر دیگری برای نمایش نیست",
    "newArtworksAppearHereAfterApproval": "آثار تازه پس از تأیید در این بخش قرار می‌گیرند.",
    "whereShouldWeStart": "از کجا شروع کنیم؟",
    "browseActiveGalleryCategoriesAndExploreEachArtis": "دسته‌بندی‌های فعال گالری را مرور کنید و به جهان هر شاخه هنری وارد شوید.",
    "noActiveCategoriesToDisplay": "دسته‌بندی فعالی برای نمایش وجود ندارد.",
    "artistsBeyondTheirWork": "هنرمندان، فراتر از آثار",
    "viewAllArtists": "دیدن همه هنرمندان",
    "featuredArtists": "هنرمندان منتخب",
    "artistsWithPublicProfilesWillAppearHere": "هنرمندان دارای پروفایل عمومی در این بخش معرفی می‌شوند.",
    "featuredArtist": "هنرمند منتخب",
    "exploreThisArtistSPublicPortfolioAndApprovedArt": "پورتفولیوی عمومی این هنرمند را ببینید و با آثار تأییدشده او آشنا شوید.",
    "viewPortfolio": "ورود به پورتفولیو",
    "featuredCollectionsAndArtists": "مجموعه‌ها و هنرمندان منتخب",
    "storiesSelectedByTheEditor": "روایت‌هایی از نگاه سردبیر",
    "curatedCollectionsThatRevealNewConnectionsBetween": "مجموعه‌هایی برای دیدن آثار در کنار یکدیگر و کشف ارتباط‌های تازه.",
    "allCollections": "همه مجموعه‌ها",
    "selectedArtworks": "اثر منتخب",
    "viewCollection": "مشاهده مجموعه",
    "selectedVoices": "صداهای منتخب",
    "exploreThisArtistSPortfolio": "با پورتفولیوی این هنرمند آشنا شوید.",
    "shareYourArtisticWorldWithOthers": "جهان هنری خود را با دیگران به اشتراک بگذارید.",
    "artistsCanCreateAnAccountCompleteTheirProfileAn": "هنرمندان می‌توانند حساب بسازند، پروفایل خود را تکمیل کنند و آثارشان را برای بررسی ارسال کنند.",
    "joinAsAnArtist": "شروع به‌عنوان هنرمند"
});
Object.assign(messages.en.home ??= {}, {
    "contemporaryIndependentArtGallery": "Contemporary independent art gallery",
    "contemporaryArtIndependentPerspectives": "Contemporary art, independent perspectives",
    "everyArtwork": "Every artwork,",
    "theBeginningOfANewPerspective": "the beginning of a new perspective.",
    "exploreTheGallery": "Explore the gallery",
    "meetTheArtists": "Meet the artists",
    "publicPagesFeatureApprovedArtworksAndPublicArtis": "Public pages feature approved artworks and public artist profiles.",
    "newInTheGallery": "New in the gallery",
    "viewArtwork": "View artwork",
    "viewAllArtworks": "View all artworks",
    "couldNotLoadGalleryContent": "Could not load gallery content",
    "pleaseTryAgain": "Please try again.",
    "noOtherArtworksToShowYet": "No other artworks to show yet",
    "newArtworksAppearHereAfterApproval": "New artworks appear here after approval.",
    "whereShouldWeStart": "Where should we start?",
    "browseActiveGalleryCategoriesAndExploreEachArtis": "Browse active gallery categories and explore each artistic discipline.",
    "noActiveCategoriesToDisplay": "No active categories to display.",
    "artistsBeyondTheirWork": "Artists beyond their work",
    "viewAllArtists": "View all artists",
    "featuredArtists": "Featured artists",
    "artistsWithPublicProfilesWillAppearHere": "Artists with public profiles will appear here.",
    "featuredArtist": "Featured artist",
    "exploreThisArtistSPublicPortfolioAndApprovedArt": "Explore this artist’s public portfolio and approved artworks.",
    "viewPortfolio": "View portfolio",
    "featuredCollectionsAndArtists": "Featured collections and artists",
    "storiesSelectedByTheEditor": "Stories selected by the editor",
    "curatedCollectionsThatRevealNewConnectionsBetween": "Curated collections that reveal new connections between artworks.",
    "allCollections": "All collections",
    "selectedArtworks": "selected artworks",
    "viewCollection": "View collection",
    "selectedVoices": "Selected voices",
    "exploreThisArtistSPortfolio": "Explore this artist’s portfolio.",
    "shareYourArtisticWorldWithOthers": "Share your artistic world with others.",
    "artistsCanCreateAnAccountCompleteTheirProfileAn": "Artists can create an account, complete their profile, and submit artworks for review.",
    "joinAsAnArtist": "Join as an artist"
});

Object.assign(messages.fa.messaging ??= {}, {
    "backToConversations": "بازگشت به گفتگوها",
    "viewArtistProfile": "مشاهده پروفایل هنرمند",
    "viewArtistPage": "مشاهده صفحه هنرمند ",
    "viewArtist": "مشاهده هنرمند",
    "privateConversation": "گفتگوی خصوصی",
    "privateDirectConversation": "گفتگوی خصوصی مستقیم",
    "moreConversationOptions": "گزینه‌های بیشتر گفتگو",
    "moreOptions": "گزینه‌های بیشتر",
    "reportConversation": "گزارش گفتگو",
    "unblockUser": "رفع مسدودسازی کاربر",
    "blockUser": "مسدودسازی کاربر",
    "sendMessage": "ارسال پیام",
    "artworkReference": "ارجاع به اثر",
    "replyAboutThisArtwork": "پاسخ درباره این اثر",
    "price": "قیمت:",
    "toman": "تومان",
    "removeArtworkReference": "حذف ارجاع به اثر",
    "selectedReply": "پاسخ انتخاب‌شده",
    "replyTo": "پاسخ به",
    "cancelReply": "لغو پاسخ",
    "messageText": "متن پیام",
    "writeAMessage": "پیام بنویسید…",
    "addImageOrPdf": "افزودن تصویر یا فایل PDF",
    "chooseImageOrPdf": "انتخاب تصویر یا فایل PDF",
    "maximumSize10MbAllowedFormatsJpgPngWebpAndPdf": "حداکثر حجم ۱۰ مگابایت؛ فرمت‌های مجاز: JPG، PNG، WebP و PDF",
    "attachmentSelected": "پیوست انتخاب شد: ",
    "kb": "کیلوبایت",
    "removeAttachment": "حذف پیوست",
    "sendingInAnotherConversationYouCannotSendAnother": "در حال ارسال در گفتگوی دیگر؛ تا پایان ارسال نمی‌توانید پیام دیگری بفرستید.",
    "uploading": "بارگذاری",
    "preparingMessage": "در حال آماده‌سازی پیام…",
    "sendingMessage": "در حال ارسال پیام",
    "conversationMessages": "پیام‌های گفتگو",
    "tryAgain": "تلاش دوباره",
    "thereAreNoMessagesInThisConversationYetStartWi": "هنوز پیامی در این گفتگو وجود ندارد. می‌توانید گفتگو را با یک پیام شروع کنید.",
    "loadingOlderMessages": "در حال دریافت پیام‌های قدیمی‌تر…",
    "jumpToLatest": "رفتن به آخر گفتگو",
    "viewArtwork": "مشاهده اثر",
    "artworkInThisConversation": "اثر مورد گفتگو",
    "viewArtworkDetails": "مشاهده جزئیات اثر",
    "viewImage": "نمایش تصویر ",
    "downloadFile": "دانلود فایل",
    "download": "دانلود",
    "previousMessage": "پیام قبلی",
    "thisMessageWasDeleted": "این پیام حذف شده است.",
    "editedMessageText": "متن ویرایش‌شده پیام",
    "save": "ذخیره",
    "edited": "ویرایش‌شده",
    "messageRead": "پیام خوانده شده",
    "messageSent": "پیام ارسال شده",
    "read": "✓✓ خوانده‌شده",
    "sent": "✓ ارسال‌شده",
    "react": "واکنش ",
    "addReaction": "افزودن واکنش",
    "messageActions": "عملیات پیام",
    "reply": "پاسخ",
    "report": "گزارش",
    "edit": "ویرایش",
    "delete": "حذف",
    "conversationList": "فهرست گفتگوها",
    "messages": "پیام‌ها",
    "aSafeSpaceForBuyersAndArtistsToConnect": "یک بستر امن برای ارتباط خریدار با هنرمند.",
    "searchConversations": "جستجو در گفتگوها…",
    "filterConversations": "فیلتر گفتگوها",
    "all": "همه",
    "unread": "خوانده‌نشده",
    "archived": "بایگانی",
    "noConversationsYetChooseDirectMessageFromAnArti": "هنوز گفتگویی ندارید. از صفحه هنرمند یا یک اثر، گزینه «پیام مستقیم» را انتخاب کنید.",
    "conversation": "گفتگو",
    "messageDeleted": "پیام حذف شده است",
    "sendAMessageToStartTheConversation": "برای شروع گفتگو پیام بفرستید",
    "sendingMessageAndAttachment": "در حال ارسال پیام و پیوست…",
    "conversationOptions": "گزینه‌های گفتگو",
    "enableNotifications": "فعال کردن اعلان‌ها",
    "muteConversation": "بی‌صدا کردن گفتگو",
    "loading": "در حال دریافت…",
    "moreConversations": "گفتگوهای بیشتر",
    "couldNotLoadConversationsPleaseTryAgain": "دریافت گفتگوها انجام نشد. دوباره تلاش کنید.",
    "preparingTheDirectConversationAndLinkingItToThe": "در حال آماده‌سازی گفتگوی مستقیم و اتصال آن به اثر…"
});
Object.assign(messages.en.messaging ??= {}, {
    "backToConversations": "Back to conversations",
    "viewArtistProfile": "View artist profile",
    "viewArtistPage": "View artist page ",
    "viewArtist": "View artist",
    "privateConversation": "Private conversation",
    "privateDirectConversation": "Private direct conversation",
    "moreConversationOptions": "More conversation options",
    "moreOptions": "More options",
    "reportConversation": "Report conversation",
    "unblockUser": "Unblock user",
    "blockUser": "Block user",
    "sendMessage": "Send message",
    "artworkReference": "Artwork reference",
    "replyAboutThisArtwork": "Reply about this artwork",
    "price": "Price:",
    "toman": "Toman",
    "removeArtworkReference": "Remove artwork reference",
    "selectedReply": "Selected reply",
    "replyTo": "Reply to",
    "cancelReply": "Cancel reply",
    "messageText": "Message text",
    "writeAMessage": "Write a message…",
    "addImageOrPdf": "Add image or PDF",
    "chooseImageOrPdf": "Choose image or PDF",
    "maximumSize10MbAllowedFormatsJpgPngWebpAndPdf": "Maximum size 10 MB; allowed formats: JPG, PNG, WebP, and PDF",
    "attachmentSelected": "Attachment selected: ",
    "kb": "KB",
    "removeAttachment": "Remove attachment",
    "sendingInAnotherConversationYouCannotSendAnother": "Sending in another conversation; you cannot send another message until it finishes.",
    "uploading": "Uploading",
    "preparingMessage": "Preparing message…",
    "sendingMessage": "Sending message",
    "conversationMessages": "Conversation messages",
    "tryAgain": "Try again",
    "thereAreNoMessagesInThisConversationYetStartWi": "There are no messages in this conversation yet. Start with a message.",
    "loadingOlderMessages": "Loading older messages…",
    "jumpToLatest": "Jump to latest",
    "viewArtwork": "View artwork",
    "artworkInThisConversation": "Artwork in this conversation",
    "viewArtworkDetails": "View artwork details",
    "viewImage": "View image ",
    "downloadFile": "Download file",
    "download": "Download",
    "previousMessage": "Previous message",
    "thisMessageWasDeleted": "This message was deleted.",
    "editedMessageText": "Edited message text",
    "save": "Save",
    "edited": "Edited",
    "messageRead": "Message read",
    "messageSent": "Message sent",
    "read": "✓✓ Read",
    "sent": "✓ Sent",
    "react": "React ",
    "addReaction": "Add reaction",
    "messageActions": "Message actions",
    "reply": "Reply",
    "report": "Report",
    "edit": "Edit",
    "delete": "Delete",
    "conversationList": "Conversation list",
    "messages": "Messages",
    "aSafeSpaceForBuyersAndArtistsToConnect": "A safe space for buyers and artists to connect.",
    "searchConversations": "Search conversations…",
    "filterConversations": "Filter conversations",
    "all": "All",
    "unread": "unread",
    "archived": "Archived",
    "noConversationsYetChooseDirectMessageFromAnArti": "No conversations yet. Choose “Direct message” from an artist or artwork page to start one.",
    "conversation": "Conversation",
    "messageDeleted": "Message deleted",
    "sendAMessageToStartTheConversation": "Send a message to start the conversation",
    "sendingMessageAndAttachment": "Sending message and attachment…",
    "conversationOptions": "Conversation options",
    "enableNotifications": "Enable notifications",
    "muteConversation": "Mute conversation",
    "loading": "Loading…",
    "moreConversations": "More conversations",
    "couldNotLoadConversationsPleaseTryAgain": "Could not load conversations. Please try again.",
    "preparingTheDirectConversationAndLinkingItToThe": "Preparing the direct conversation and linking it to the artwork…"
});

Object.assign(messages.fa.artworks ??= {}, {
    "comment": "دیدگاه",
    "user": "کاربر",
    "delete": "حذف",
    "thisCommentWasDeleted": "این دیدگاه حذف شده است.",
    "reply": "پاسخ",
    "reportComment": "گزارش دیدگاه",
    "repliesToThisComment": "پاسخ‌های این دیدگاه",
    "thisReplyWasDeleted": "این پاسخ حذف شده است.",
    "reportReply": "گزارش پاسخ",
    "yourReportHasBeenSubmittedForReview": "گزارش شما ثبت شد و برای بررسی ارسال شد.",
    "artworkLinkShared": "لینک اثر به اشتراک گذاشته شد.",
    "artworkLinkCopied": "لینک اثر کپی شد.",
    "automaticCopyingIsUnavailableArtworkUrl": "امکان کپی خودکار وجود ندارد. نشانی اثر: ",
    "directSharingWasUnavailableTheArtworkLinkWasCop": "اشتراک‌گذاری مستقیم در دسترس نبود؛ لینک اثر کپی شد.",
    "sharingFailedArtworkUrl": "اشتراک‌گذاری انجام نشد. نشانی اثر: ",
    "discussionAboutThisArtwork": "گفت‌وگو درباره اثر",
    "engageWithTheArtworkAndConnectRespectfullyWithT": "تعامل با اثر هنری و گفت‌وگوی محترمانه با جامعه رادمن",
    "shareArtwork": "اشتراک‌گذاری اثر",
    "liked": "پسندیده‌اید",
    "like": "پسندیدن",
    "signInToLike": "برای پسندیدن وارد شوید",
    "couldNotSaveYourLike": "ثبت پسند انجام نشد.",
    "cancelReply": "لغو پاسخ",
    "yourReply": "پاسخ شما",
    "yourComment": "دیدگاه شما",
    "writeYourComment": "دیدگاه خود را بنویسید...",
    "submitting": "در حال ثبت...",
    "postComment": "ثبت دیدگاه",
    "couldNotPostCommentCheckTheTextAndTryAgain": "ثبت دیدگاه انجام نشد. متن را بررسی و دوباره تلاش کنید.",
    "signIn": "وارد شوید",
    "toCommentOrReply": " تا دیدگاه بنویسید یا پاسخ دهید.",
    "reasonForReport": "دلیل گزارش",
    "spam": "هرزنامه",
    "harassmentOrAbuse": "آزار یا توهین",
    "copyrightInfringement": "نقض حقوق اثر",
    "other": "سایر",
    "submitReport": "ارسال گزارش",
    "cancel": "انصراف",
    "couldNotSubmitReport": "ارسال گزارش انجام نشد.",
    "couldNotDeleteCommentPleaseTryAgain": "حذف دیدگاه انجام نشد. دوباره تلاش کنید.",
    "loadingComments": "در حال دریافت دیدگاه‌ها...",
    "couldNotLoadComments": "دریافت دیدگاه‌ها انجام نشد.",
    "tryAgain": "تلاش دوباره",
    "noCommentsYet": "هنوز دیدگاهی ثبت نشده است.",
    "commentPages": "صفحه‌بندی دیدگاه‌ها",
    "previousComments": "دیدگاه‌های قبلی",
    "nextComments": "دیدگاه‌های بعدی",
    "relatedArtworks": "آثار مرتبط"
});
Object.assign(messages.en.artworks ??= {}, {
    "comment": "Comment",
    "user": "User",
    "delete": "Delete",
    "thisCommentWasDeleted": "This comment was deleted.",
    "reply": "Reply",
    "reportComment": "Report comment",
    "repliesToThisComment": "Replies to this comment",
    "thisReplyWasDeleted": "This reply was deleted.",
    "reportReply": "Report reply",
    "yourReportHasBeenSubmittedForReview": "Your report has been submitted for review.",
    "artworkLinkShared": "Artwork link shared.",
    "artworkLinkCopied": "Artwork link copied.",
    "automaticCopyingIsUnavailableArtworkUrl": "Automatic copying is unavailable. Artwork URL: ",
    "directSharingWasUnavailableTheArtworkLinkWasCop": "Direct sharing was unavailable; the artwork link was copied.",
    "sharingFailedArtworkUrl": "Sharing failed. Artwork URL: ",
    "discussionAboutThisArtwork": "Discussion about this artwork",
    "engageWithTheArtworkAndConnectRespectfullyWithT": "Engage with the artwork and connect respectfully with the Rademan community",
    "shareArtwork": "Share artwork",
    "liked": "Liked",
    "like": "Like",
    "signInToLike": "Sign in to like",
    "couldNotSaveYourLike": "Could not save your like.",
    "cancelReply": "Cancel reply",
    "yourReply": "Your reply",
    "yourComment": "Your comment",
    "writeYourComment": "Write your comment...",
    "submitting": "Submitting...",
    "postComment": "Post comment",
    "couldNotPostCommentCheckTheTextAndTryAgain": "Could not post comment. Check the text and try again.",
    "signIn": "Sign in",
    "toCommentOrReply": " to comment or reply.",
    "reasonForReport": "Reason for report",
    "spam": "Spam",
    "harassmentOrAbuse": "Harassment or abuse",
    "copyrightInfringement": "Copyright infringement",
    "other": "Other",
    "submitReport": "Submit report",
    "cancel": "Cancel",
    "couldNotSubmitReport": "Could not submit report.",
    "couldNotDeleteCommentPleaseTryAgain": "Could not delete comment. Please try again.",
    "loadingComments": "Loading comments...",
    "couldNotLoadComments": "Could not load comments.",
    "tryAgain": "Try again",
    "noCommentsYet": "No comments yet.",
    "commentPages": "Comment pages",
    "previousComments": "Previous comments",
    "nextComments": "Next comments",
    "relatedArtworks": "Related artworks"
});

Object.assign(messages.fa.messaging ??= {}, {
    "relatedArtworks": "آثار مرتبط",
    "reply": "پاسخ",
    "sendAMessageAbout": "ارسال پیام درباره ",
    "couldNotLoadMessagesPleaseTryAgain": "دریافت پیام‌ها انجام نشد. دوباره تلاش کنید.",
    "couldNotUpdateConversationSettings": "به‌روزرسانی وضعیت گفتگو انجام نشد.",
    "aConversationCannotBeStartedBecauseOfAccessRest": "شروع گفتگو به‌دلیل محدودیت دسترسی یا تنظیمات ایمنی ممکن نیست.",
    "thisArtistOrArtworkIsNoLongerPubliclyAvailable": "این هنرمند یا اثر دیگر برای نمایش عمومی در دسترس نیست.",
    "couldNotStartADirectConversationCheckYourConnec": "شروع گفتگوی مستقیم انجام نشد. اتصال را بررسی کنید و دوباره تلاش کنید.",
    "couldNotLoadConversationSafetyStatus": "وضعیت ایمنی گفتگو دریافت نشد.",
    "couldNotLoadOlderMessagesPleaseTryAgain": "دریافت پیام‌های قدیمی‌تر انجام نشد. دوباره تلاش کنید.",
    "attachment": "فایل پیوست",
    "theDatabaseHasNotYetBeenUpdatedToSupportArtwor": "برای ارسال کارت اثر، پایگاه داده هنوز به‌روزرسانی نشده است. کارت اثر را حذف کنید تا پیام عادی ارسال شود؛ سپس مدیر فنی باید مهاجرت پایگاه داده را اجرا کند.",
    "couldNotSendTheMessageOrAttachmentCheckYourCon": "ارسال پیام یا پیوست انجام نشد. وضعیت اتصال و پاسخ سرور را بررسی و دوباره تلاش کنید.",
    "couldNotEditTheMessagePleaseTryAgain": "ویرایش پیام انجام نشد. دوباره تلاش کنید.",
    "deleteThisMessageForBothParticipants": "این پیام برای هر دو طرف حذف شود؟",
    "couldNotDeleteTheMessagePleaseTryAgain": "حذف پیام انجام نشد. دوباره تلاش کنید.",
    "brieflyExplainWhyYouAreReportingThisMessage": "دلیل گزارش این پیام را کوتاه توضیح دهید:",
    "yourReportHasBeenSubmittedForReview": "گزارش شما برای بررسی ثبت شد.",
    "couldNotSubmitTheReportPleaseTryAgain": "ثبت گزارش انجام نشد. دوباره تلاش کنید.",
    "brieflyExplainWhyYouAreReportingThisConversation": "دلیل گزارش این گفتگو را کوتاه توضیح دهید:",
    "conversationReportSubmittedForReview": "گزارش گفتگو برای بررسی ثبت شد.",
    "couldNotSubmitTheConversationReport": "ثبت گزارش گفتگو انجام نشد.",
    "userUnblocked": "مسدودسازی برداشته شد.",
    "blockingThisUserWillStopBothParticipantsFromSen": "با مسدودسازی این کاربر، ارسال پیام در این گفتگو برای هر دو طرف متوقف می‌شود. ادامه می‌دهید؟",
    "userBlocked": "کاربر مسدود شد.",
    "couldNotUpdateTheBlockStatus": "به‌روزرسانی وضعیت مسدودسازی انجام نشد.",
    "couldNotAddTheReactionPleaseTryAgain": "ثبت واکنش انجام نشد. دوباره تلاش کنید.",
    "messagingCenter": "مرکز پیام‌ها",
    "selectAConversationToViewMessages": "برای مشاهده پیام‌ها یک گفتگو را انتخاب کنید.",
    "checkingConversationSafety": "در حال بررسی وضعیت ایمنی گفتگو…",
    "fileSizeMustNotExceed10Mb": "حجم فایل نباید بیشتر از ۱۰ مگابایت باشد."
});
Object.assign(messages.en.messaging ??= {}, {
    "relatedArtworks": "Related artworks",
    "reply": "Reply",
    "sendAMessageAbout": "Send a message about ",
    "couldNotLoadMessagesPleaseTryAgain": "Could not load messages. Please try again.",
    "couldNotUpdateConversationSettings": "Could not update conversation settings.",
    "aConversationCannotBeStartedBecauseOfAccessRest": "A conversation cannot be started because of access restrictions or safety settings.",
    "thisArtistOrArtworkIsNoLongerPubliclyAvailable": "This artist or artwork is no longer publicly available.",
    "couldNotStartADirectConversationCheckYourConnec": "Could not start a direct conversation. Check your connection and try again.",
    "couldNotLoadConversationSafetyStatus": "Could not load conversation safety status.",
    "couldNotLoadOlderMessagesPleaseTryAgain": "Could not load older messages. Please try again.",
    "attachment": "Attachment",
    "theDatabaseHasNotYetBeenUpdatedToSupportArtwor": "The database has not yet been updated to support artwork cards. Remove the artwork card and send a regular message; a technical administrator must then run the database migration.",
    "couldNotSendTheMessageOrAttachmentCheckYourCon": "Could not send the message or attachment. Check your connection and the server response, then try again.",
    "couldNotEditTheMessagePleaseTryAgain": "Could not edit the message. Please try again.",
    "deleteThisMessageForBothParticipants": "Delete this message for both participants?",
    "couldNotDeleteTheMessagePleaseTryAgain": "Could not delete the message. Please try again.",
    "brieflyExplainWhyYouAreReportingThisMessage": "Briefly explain why you are reporting this message:",
    "yourReportHasBeenSubmittedForReview": "Your report has been submitted for review.",
    "couldNotSubmitTheReportPleaseTryAgain": "Could not submit the report. Please try again.",
    "brieflyExplainWhyYouAreReportingThisConversation": "Briefly explain why you are reporting this conversation:",
    "conversationReportSubmittedForReview": "Conversation report submitted for review.",
    "couldNotSubmitTheConversationReport": "Could not submit the conversation report.",
    "userUnblocked": "User unblocked.",
    "blockingThisUserWillStopBothParticipantsFromSen": "Blocking this user will stop both participants from sending messages in this conversation. Continue?",
    "userBlocked": "User blocked.",
    "couldNotUpdateTheBlockStatus": "Could not update the block status.",
    "couldNotAddTheReactionPleaseTryAgain": "Could not add the reaction. Please try again.",
    "messagingCenter": "Messaging center",
    "selectAConversationToViewMessages": "Select a conversation to view messages.",
    "checkingConversationSafety": "Checking conversation safety…",
    "fileSizeMustNotExceed10Mb": "File size must not exceed 10 MB."
});

Object.assign(messages.fa.artists ??= {}, {
    "follow": "دنبال کردن",
    "artwork": "اثر"
});
Object.assign(messages.en.artists ??= {}, {
    "follow": "Follow",
    "artwork": "artwork"
});

Object.assign(messages.fa.admin ??= {}, {
    "messageReports": "گزارش‌های پیام",
    "actionFailed": "عملیات انجام نشد"
});
Object.assign(messages.en.admin ??= {}, {
    "messageReports": "Message reports",
    "actionFailed": "Action failed"
});

Object.assign(messages.fa.artworks ??= {}, {});
Object.assign(messages.en.artworks ??= {}, {});

Object.assign(messages.fa.messaging ??= {}, {
    "theMessageWasSavedButTheAttachmentFailedToUplo": "پیام ذخیره شد، اما بارگذاری پیوست انجام نشد. فایل همچنان انتخاب‌شده است؛ برای تلاش دوباره ارسال را بزنید.",
});
Object.assign(messages.en.messaging ??= {}, {
    "theMessageWasSavedButTheAttachmentFailedToUplo": "The message was saved, but the attachment failed to upload. The file is still selected; press send to try again.",
});

Object.assign(messages.fa.artists ??= {}, {});
Object.assign(messages.en.artists ??= {}, {});

Object.assign(messages.fa.public ??= {}, {
    "featuredCollections": "مجموعه‌های منتخب",
    "couldNotLoadCollections": "دریافت مجموعه‌ها ممکن نشد",
    "pleaseTryAgain": "لطفاً دوباره تلاش کنید.",
    "viewCollection": "مشاهده مجموعه",
    "noCollectionsHaveBeenPublishedYet": "هنوز مجموعه‌ای منتشر نشده است",
    "featuredCollectionsWillAppearHereOnceTheyAreRea": "مجموعه‌های منتخب پس از آماده‌سازی در این بخش نمایش داده می‌شوند.",
    "thisCollectionIsUnavailable": "این مجموعه در دسترس نیست",
    "itMayHaveBeenUnpublishedOrItsAddressMayHaveCh": "ممکن است انتشار آن متوقف شده باشد یا نشانی تغییر کرده باشد.",
    "backToCollections": "بازگشت به مجموعه‌ها",
    "noArtworksInThisCollection": "اثری در این مجموعه موجود نیست",
    "welcome": "خوش آمدید، ",
    "manageYourProfileAndSubmittedArtworksAndConnect": "پروفایل و آثار ارسالی خود را مدیریت کنید و از بخش پیام‌های مستقیم با خریداران در ارتباط باشید.",
    "loadingProfile": "در حال دریافت پروفایل…",
    "manageProfile": "مدیریت پروفایل",
    "artworkManagement": "مدیریت آثار",
    "directMessages": "پیام‌های مستقیم",
    "newMessages": "پیام‌های جدید",
    "whenYouReceiveANewWorkspaceMessage": "هنگامی که پیام تازه‌ای در فضای کاربری دریافت می‌کنید",
    "newFollowers": "دنبال‌کننده‌های تازه",
    "whenSomeoneFollowsYou": "هنگامی که کاربری شما را دنبال می‌کند",
    "artworkLikes": "پسندیدن آثار",
    "whenSomeoneLikesOneOfYourArtworks": "هنگامی که کسی یکی از آثار شما را می‌پسندد",
    "artworkComments": "دیدگاه‌های آثار",
    "whenSomeoneCommentsOnOneOfYourArtworks": "هنگامی که کسی درباره یکی از آثار شما دیدگاه می‌نویسد",
    "commentReplies": "پاسخ به دیدگاه‌ها",
    "whenSomeoneRepliesToYourComment": "هنگامی که کسی به دیدگاه شما پاسخ می‌دهد",
    "couldNotSaveSettingsPleaseTryAgain": "ذخیره تنظیمات انجام نشد. دوباره تلاش کنید.",
    "settings": "تنظیمات",
    "manageWorkspaceAppearanceAndNotificationPreference": "ترجیحات نمایش و اعلان‌های فضای کاربری را از یک بخش مدیریت کنید.",
    "workspaceTheme": "پوسته محیط کاربری",
    "currentMode": "حالت فعلی",
    "changeTheme": "تغییر پوسته",
    "inAppNotifications": "اعلان‌های درون‌برنامه‌ای",
    "chooseWhichEventsAppearInYourNotificationInbox": "رویدادهایی را که می‌خواهید در صندوق اعلان‌ها ببینید انتخاب کنید.",
    "savedAutomatically": "ذخیره خودکار",
    "couldNotLoadNotificationSettingsReloadThePage": "دریافت تنظیمات اعلان‌ها انجام نشد. صفحه را دوباره بارگذاری کنید.",
    "loadingSettings": "در حال دریافت تنظیمات…",
    "emailAndSmsNotificationsAreDisabledInThisVersio": "اعلان ایمیلی و پیامکی در این نسخه غیرفعال است.",
    "thisPageIsListedInTheMvp2RoadmapItsFullPubli": "این صفحه در نقشه مسیرهای MVP 2 ثبت شده و محتوای کامل آن در مرحله محتوای عمومی تکمیل می‌شود.",
    "yourSubmittedArtworks": "آثار ثبت‌شده شما",
    "editArtwork": "ویرایش اثر"
});
Object.assign(messages.en.public ??= {}, {
    "featuredCollections": "Featured collections",
    "couldNotLoadCollections": "Could not load collections",
    "pleaseTryAgain": "Please try again.",
    "viewCollection": "View collection",
    "noCollectionsHaveBeenPublishedYet": "No collections have been published yet",
    "featuredCollectionsWillAppearHereOnceTheyAreRea": "Featured collections will appear here once they are ready.",
    "thisCollectionIsUnavailable": "This collection is unavailable",
    "itMayHaveBeenUnpublishedOrItsAddressMayHaveCh": "It may have been unpublished or its address may have changed.",
    "backToCollections": "Back to collections",
    "noArtworksInThisCollection": "No artworks in this collection",
    "welcome": "Welcome, ",
    "manageYourProfileAndSubmittedArtworksAndConnect": "Manage your profile and submitted artworks, and connect with buyers through direct messages.",
    "loadingProfile": "Loading profile…",
    "manageProfile": "Manage profile",
    "artworkManagement": "Artwork management",
    "directMessages": "Direct messages",
    "newMessages": "New messages",
    "whenYouReceiveANewWorkspaceMessage": "When you receive a new workspace message",
    "newFollowers": "New followers",
    "whenSomeoneFollowsYou": "When someone follows you",
    "artworkLikes": "Artwork likes",
    "whenSomeoneLikesOneOfYourArtworks": "When someone likes one of your artworks",
    "artworkComments": "Artwork comments",
    "whenSomeoneCommentsOnOneOfYourArtworks": "When someone comments on one of your artworks",
    "commentReplies": "Comment replies",
    "whenSomeoneRepliesToYourComment": "When someone replies to your comment",
    "couldNotSaveSettingsPleaseTryAgain": "Could not save settings. Please try again.",
    "settings": "Settings",
    "manageWorkspaceAppearanceAndNotificationPreference": "Manage workspace appearance and notification preferences in one place.",
    "workspaceTheme": "Workspace theme",
    "currentMode": "Current mode",
    "changeTheme": "Change theme",
    "inAppNotifications": "In-app notifications",
    "chooseWhichEventsAppearInYourNotificationInbox": "Choose which events appear in your notification inbox.",
    "savedAutomatically": "Saved automatically",
    "couldNotLoadNotificationSettingsReloadThePage": "Could not load notification settings. Reload the page.",
    "loadingSettings": "Loading settings…",
    "emailAndSmsNotificationsAreDisabledInThisVersio": "Email and SMS notifications are disabled in this version.",
    "thisPageIsListedInTheMvp2RoadmapItsFullPubli": "This page is listed in the MVP 2 roadmap. Its full public content will be added in a later phase.",
    "yourSubmittedArtworks": "Your submitted artworks",
    "editArtwork": "Edit artwork"
});

Object.assign(messages.fa.admin ??= {}, { queueForReview: "آثار در صف بررسی" });
Object.assign(messages.en.admin ??= {}, { queueForReview: "Works awaiting review" });

Object.assign(messages.fa.admin ??= {}, { operationFailed: "عملیات انجام نشد" });
Object.assign(messages.en.admin ??= {}, { operationFailed: "The operation could not be completed" });

Object.assign(messages.fa.artist ??= {}, { profilePublicChecklist: "برای نمایش عمومی، وضعیت و اطلاعات پروفایل را بررسی کنید." });
Object.assign(messages.en.artist ??= {}, { profilePublicChecklist: "Review your profile status and details before making it public." });

Object.assign(messages.fa.artists ??= {}, { directoryTitle: "فهرست هنرمندان" });
Object.assign(messages.en.artists ??= {}, { directoryTitle: "Artist directory" });

Object.assign(messages.fa.artists ??= {}, { artistArtworkCollection: "مجموعه آثار هنرمند" });
Object.assign(messages.en.artists ??= {}, { artistArtworkCollection: "Artist's artwork collection" });

Object.assign(messages.fa.auth ??= {}, {
    "checkingYourAccount": "در حال بررسی حساب کاربری…",
    "couldNotRetrieveAccountStatusReloadThePage": "وضعیت حساب دریافت نشد. صفحه را دوباره بارگذاری کنید.",
    "tooManyAttemptsPleaseTryAgainLater": "تعداد تلاش‌ها زیاد است. کمی بعد دوباره امتحان کنید.",
    "signInOrRegistrationFailedCheckYourConnectionAn": "ورود یا ثبت‌نام انجام نشد. اتصال را بررسی و دوباره تلاش کنید.",
    "backToRademan": "بازگشت به ردّمن",
    "createAnAccount": "ساخت حساب کاربری",
    "signInToYourAccount": "ورود به حساب",
    "signIn": "ورود",
    "createAccount": "ایجاد حساب",
    "accountType": "نوع حساب",
    "buyer": "خریدار",
    "artist": "هنرمند",
    "fullName": "نام و نام خانوادگی",
    "email": "ایمیل",
    "password": "گذرواژه",
    "confirmPassword": "تکرار گذرواژه",
    "pleaseWait": "لطفاً صبر کنید…",
    "publicRegistrationIsAvailableForBuyersAndArtists": "ثبت‌نام عمومی فقط برای خریدار و هنرمند فعال است. حساب مدیر باید از سمت سرور ایجاد شود."
});
Object.assign(messages.en.auth ??= {}, {
    "checkingYourAccount": "Checking your account…",
    "couldNotRetrieveAccountStatusReloadThePage": "Could not retrieve account status. Reload the page.",
    "tooManyAttemptsPleaseTryAgainLater": "Too many attempts. Please try again later.",
    "signInOrRegistrationFailedCheckYourConnectionAn": "Sign-in or registration failed. Check your connection and try again.",
    "backToRademan": "Back to Rademan",
    "createAnAccount": "Create an account",
    "signInToYourAccount": "Sign in to your account",
    "signIn": "Sign in",
    "createAccount": "Create account",
    "accountType": "Account type",
    "buyer": "Buyer",
    "artist": "Artist",
    "fullName": "Full name",
    "email": "Email",
    "password": "Password",
    "confirmPassword": "Confirm password",
    "pleaseWait": "Please wait…",
    "publicRegistrationIsAvailableForBuyersAndArtists": "Public registration is available for buyers and artists only. Administrator accounts must be created by the server."
});

Object.assign(messages.fa.public ??= {}, {
    "signOutFailedCheckYourConnection": "خروج انجام نشد. اتصال را بررسی کنید.",
    "skipToMainContent": "رفتن به محتوای اصلی",
    "openMainMenu": "باز کردن منوی اصلی",
    "menu": "منو",
    "closeMenu": "بستن منو",
    "discoverArtArtistsAndYourWorkspace": "کشف هنر، هنرمندان و فضای کاربری",
    "discover": "برای کشف",
    "breadcrumb": "مسیر صفحه",
    "aPlaceToDiscoverIndependentArtMeetArtistsAndCo": "فضایی برای کشف آثار هنری مستقل، شناخت هنرمندان و ارتباط درباره هنر.",
    "exploreTheGallery": "گشت‌وگذار در گالری",
    "label": "پیوندهای ردّمن",
    "artworkGallery": "گالری آثار",
    "artists": "هنرمندان",
    "featuredCollections": "مجموعه‌های منتخب",
    "aboutUs": "درباره ما",
    "help": "راهنما",
    "contactUs": "تماس با ما"
});
Object.assign(messages.en.public ??= {}, {
    "signOutFailedCheckYourConnection": "Sign out failed. Check your connection.",
    "skipToMainContent": "Skip to main content",
    "openMainMenu": "Open main menu",
    "menu": "Menu",
    "closeMenu": "Close menu",
    "discoverArtArtistsAndYourWorkspace": "Discover art, artists, and your workspace",
    "discover": "Discover",
    "breadcrumb": "Breadcrumb",
    "aPlaceToDiscoverIndependentArtMeetArtistsAndCo": "A place to discover independent art, meet artists, and connect through art.",
    "exploreTheGallery": "Explore the gallery",
    "label": "Rademan links",
    "artworkGallery": "Artwork gallery",
    "artists": "Artists",
    "featuredCollections": "Featured collections",
    "aboutUs": "About us",
    "help": "Help",
    "contactUs": "Contact us"
});

Object.assign(messages.fa.common ??= {}, {
    "openAccountMenu": "باز کردن منوی حساب کاربری",
    "closeMenu": "بستن منو",
    "discoverArtArtistsAndYourWorkspace": "کشف هنر، هنرمندان و فضای کاربری",
    "discover": "کشف",
    "signOut": "خروج از حساب",
    "breadcrumb": "مسیر صفحه"
});
Object.assign(messages.en.common ??= {}, {
    "openAccountMenu": "Open account menu",
    "closeMenu": "Close menu",
    "discoverArtArtistsAndYourWorkspace": "Discover art, artists, and your workspace",
    "discover": "Discover",
    "signOut": "Sign out",
    "breadcrumb": "Breadcrumb"
});

Object.assign(messages.fa.navigation ??= {}, {
    "changeTheme": "تغییر پوسته",
    "theme": "پوسته:",
    "couldNotLoadNotifications": "دریافت اعلان‌ها انجام نشد.",
    "couldNotUpdateNotifications": "به‌روزرسانی اعلان‌ها انجام نشد.",
    "notifications": "اعلان‌ها",
    "unread": "خوانده‌نشده",
    "new": "جدید",
    "updatesAboutMessagesArtworksAndArtists": "خبرهای تازه درباره پیام‌ها، آثار و هنرمندان",
    "markAllAsRead": "خواندن همه",
    "closeNotifications": "بستن اعلان‌ها",
    "noNotificationsYet": "هنوز اعلانی ندارید",
    "recentActivityWillAppearHere": "فعالیت‌های تازه در این بخش نمایش داده می‌شوند.",
    "notificationPages": "صفحه‌بندی اعلان‌ها",
    "newer": "جدیدتر",
    "older": "قدیمی‌تر",
    "home": "خانه",
    "discover": "کشف",
    "artists": "هنرمندان",
    "collections": "مجموعه‌ها",
    "explore": "ناوبری بخش‌های عمومی",
    "unreadConversations": "گفتگوهای خوانده‌نشده",
    "yourWorkspace": "بخش‌های اصلی حساب کاربری",
    "signIn": "ورود",
    "createAnAccount": "ساخت حساب کاربری",
    "dashboard": "داشبورد",
    "content": "محتوا",
    "create": "ثبت اثر",
    "messages": "پیام‌ها",
    "settings": "تنظیمات",
    "users": "کاربران",
    "artworks": "آثار",
    "safety": "ایمنی",
    "comments": "دیدگاه‌ها",
    "editorial": "سردبیری",
    "signOut": "خروج از حساب"
});
Object.assign(messages.en.navigation ??= {}, {
    "changeTheme": "Change theme",
    "theme": "Theme:",
    "couldNotLoadNotifications": "Could not load notifications.",
    "couldNotUpdateNotifications": "Could not update notifications.",
    "notifications": "Notifications",
    "unread": "unread",
    "new": "New",
    "updatesAboutMessagesArtworksAndArtists": "Updates about messages, artworks, and artists",
    "markAllAsRead": "Mark all as read",
    "closeNotifications": "Close notifications",
    "noNotificationsYet": "No notifications yet",
    "recentActivityWillAppearHere": "Recent activity will appear here.",
    "notificationPages": "Notification pages",
    "newer": "Newer",
    "older": "Older",
    "home": "Home",
    "discover": "Discover",
    "artists": "Artists",
    "collections": "Collections",
    "explore": "Explore",
    "unreadConversations": "unread conversations",
    "yourWorkspace": "Your workspace",
    "signIn": "Sign in",
    "createAnAccount": "Create an account",
    "dashboard": "Dashboard",
    "content": "Content",
    "create": "Create",
    "messages": "Messages",
    "settings": "Settings",
    "users": "Users",
    "artworks": "Artworks",
    "safety": "Safety",
    "comments": "Comments",
    "editorial": "Editorial",
    "signOut": "Sign out"
});

Object.assign(messages.fa.navigation ??= {}, {
    "breadcrumb": "مسیر صفحه",
    "couldNotConnectToYourAccount": "ارتباط با حساب کاربری برقرار نشد",
    "tryAgain": "تلاش دوباره",
    "accessToThisSectionIsNotPermitted": "دسترسی به این بخش مجاز نیست",
    "thisAccountRoleCannotAccessThisWorkspacePermissi": "نقش این حساب اجازه ورود به این فضای کاربری را ندارد. مجوزهای واقعی همچنان در سمت سرور بررسی می‌شوند.",
    "goBack": "بازگشت",
    "pageNotFound": "این صفحه پیدا نشد",
    "theAddressIsInvalidOrThePageMayHaveMoved": "نشانی واردشده معتبر نیست یا صفحه جابه‌جا شده است.",
    "backToHomepage": "بازگشت به صفحه اصلی"
});
Object.assign(messages.en.navigation ??= {}, {
    "breadcrumb": "Breadcrumb",
    "couldNotConnectToYourAccount": "Could not connect to your account",
    "tryAgain": "Try again",
    "accessToThisSectionIsNotPermitted": "Access to this section is not permitted",
    "thisAccountRoleCannotAccessThisWorkspacePermissi": "This account role cannot access this workspace. Permissions are still enforced by the server.",
    "goBack": "Go back",
    "pageNotFound": "Page not found",
    "theAddressIsInvalidOrThePageMayHaveMoved": "The address is invalid or the page may have moved.",
    "backToHomepage": "Back to homepage"
});

Object.assign(messages.fa.navigation ??= {}, {
    "home": "خانه"
});
Object.assign(messages.en.navigation ??= {}, {
    "home": "Home"
});

Object.assign(messages.fa.common ??= {}, {
    "label": "بستن",
    "loading": "در حال بارگذاری…",
    "selectedFile": "فایل انتخاب‌شده",
    "uploadProgress": "پیشرفت بارگذاری",
    "dismissNotification": "بستن اعلان",
    "imageUnavailable": "تصویر در دسترس نیست",
    "imageDisplayError": "خطا در نمایش تصویر",
    "theFileCouldNotBeFoundOrLoaded": "فایل پیدا نشد یا دریافت آن ناموفق بود.",
    "noImageUrlWasProvided": "نشانی تصویر ثبت نشده است.",
    "breadcrumb": "مسیر صفحه"
});
Object.assign(messages.en.common ??= {}, {
    "label": "Close",
    "loading": "Loading…",
    "selectedFile": "Selected file",
    "uploadProgress": "Upload progress",
    "dismissNotification": "Dismiss notification",
    "imageUnavailable": "Image unavailable",
    "imageDisplayError": "Image display error",
    "theFileCouldNotBeFoundOrLoaded": "The file could not be found or loaded.",
    "noImageUrlWasProvided": "No image URL was provided.",
    "breadcrumb": "Breadcrumb"
});

Object.assign(messages.fa.admin ??= {}, {
    account: 'حساب کاربری',
    administration: 'مدیریت',
    administrator: 'مدیر',
    artist: 'هنرمند',
    author: 'نویسنده',
    cancel: 'لغو',
    dimensions: 'ابعاد',
    medium: 'تکنیک و مواد',
    position: 'موقعیت',
    refresh: 'تازه‌سازی',
    reviewed: 'بررسی‌شده',
    unpublish: 'لغو انتشار',
    user: 'کاربر',
    users: 'کاربران',
    welcome: 'خوش آمدید',
    year: 'سال',
});
Object.assign(messages.en.admin ??= {}, {
    account: 'Account',
    administration: 'Administration',
    administrator: 'Administrator',
    artist: 'Artist',
    author: 'Author',
    cancel: 'Cancel',
    dimensions: 'Dimensions',
    medium: 'Medium',
    position: 'Position',
    refresh: 'Refresh',
    reviewed: 'Reviewed',
    unpublish: 'Unpublish',
    user: 'User',
    users: 'Users',
    welcome: 'Welcome',
    year: 'Year',
});
Object.assign(messages.fa.common.brand, { homeLink: 'ردّمن، صفحه اصلی' });
Object.assign(messages.en.common.brand, { homeLink: 'Rademan home' });
Object.assign(messages.fa.mediaCollection ??= {}, {
    ariaLabel: 'نمایش مجموعه رسانه‌ها', settings: 'تنظیمات نمایش', description: 'چیدمان، تعداد ستون‌ها و جزئیات کارت‌ها را تنظیم کنید.',
    layoutType: 'نوع چیدمان', cardDesign: 'طراحی کارت‌ها', cardDesignDescription: 'برای چیدمان انتخاب‌شده، ظاهر کارت آثار و هنرمندان را جداگانه انتخاب کنید.',
    columnCount: 'تعداد ستون‌ها', columnCountDescription: 'تعداد ستون‌ها را برای هر اندازه صفحه جداگانه انتخاب کنید.',
    columnCountHint: 'تنظیم تعداد ستون‌ها فقط در چیدمان شبکه‌ای و آجری کاربرد دارد.',
    column: 'ستون', cardDetails: 'نمایش جزئیات کارت‌ها', cardDetailsDescription: 'جزئیات دلخواه را در همه چیدمان‌ها روشن یا خاموش کنید. اگر همه گزینه‌ها خاموش باشند، فقط تصویر نمایش داده می‌شود.',
    showAllDetails: 'نمایش همه جزئیات', apply: 'اعمال تنظیمات',
});
Object.assign(messages.en.mediaCollection ??= {}, {
    ariaLabel: 'Media collection', settings: 'Display settings', description: 'Configure the layout, column count, and card details.',
    layoutType: 'Layout type', cardDesign: 'Card design', cardDesignDescription: 'Choose the artwork and artist card appearance separately for the selected layout.',
    columnCount: 'Column count', columnCountDescription: 'Choose the column count separately for each screen size.',
    columnCountHint: 'Column count settings apply only to grid and masonry layouts.',
    column: 'columns', cardDetails: 'Card details', cardDetailsDescription: 'Toggle the details you want across all layouts. If every option is off, only the image is shown.',
    showAllDetails: 'Show all details', apply: 'Apply settings',
});

Object.assign(messages.fa.navigation ??= {}, { updateStatusFailed: 'به‌روزرسانی وضعیت اعلان انجام نشد.' });
Object.assign(messages.en.navigation ??= {}, { updateStatusFailed: 'Could not update the notification status.' });

Object.assign(messages.fa.messaging ??= {}, { archiveConversation: 'بایگانی گفتگو' });
Object.assign(messages.en.messaging ??= {}, { archiveConversation: 'Archive conversation' });
Object.assign(messages.fa.collections ??= {}, { artworksInCollection: 'آثار این مجموعه' });
Object.assign(messages.en.collections ??= {}, { artworksInCollection: 'Artworks in this collection' });

// Collision-free semantic labels added during the localization integrity pass.
Object.assign(messages.fa.artworks ??= {}, {
    category: 'دسته‌بندی', medium: 'تکنیک و مواد', availability: 'وضعیت دسترسی',
    filters: 'فیلترها', filterAndSortArtworks: 'فیلتر و مرتب‌سازی آثار',
    clearFilters: 'پاک‌کردن فیلترها', applyFilters: 'اعمال فیلترها',
});
Object.assign(messages.en.artworks ??= {}, {
    category: 'Category', medium: 'Medium', availability: 'Availability',
    filters: 'Filters', filterAndSortArtworks: 'Filter and sort artworks',
    clearFilters: 'Clear filters', applyFilters: 'Apply filters',
});
Object.assign(messages.fa.messaging ??= {}, {
    label: 'پیام‌ها',
    newMessages: { one: '{{count}} پیام جدید', other: '{{count}} پیام جدید' },
    unreadMessages: { one: '{{count}} پیام خوانده‌نشده', other: '{{count}} پیام خوانده‌نشده' },
    restoreConversation: 'بازیابی گفتگو از بایگانی', participant: 'کاربر',
    blockedByYou: 'شما این کاربر را مسدود کرده‌اید؛ برای ادامه گفتگو، ابتدا مسدودسازی را بردارید.',
    blockedYou: 'این کاربر شما را مسدود کرده است؛ امکان ارسال پیام در این گفتگو وجود ندارد.',
    conversationRestricted: 'این گفتگو به‌دلیل تنظیمات ایمنی امکان ارسال پیام ندارد.',
});
Object.assign(messages.en.messaging ??= {}, {
    label: 'Messages',
    newMessages: { one: '{{count}} new message', other: '{{count}} new messages' },
    unreadMessages: { one: '{{count}} unread message', other: '{{count}} unread messages' },
    restoreConversation: 'Restore conversation from archive', participant: 'Participant',
    blockedByYou: 'You have blocked this user. Unblock them to continue this conversation.',
    blockedYou: 'This user has blocked you. You cannot send messages in this conversation.',
    conversationRestricted: 'Messaging is unavailable in this conversation due to its safety settings.',
});


// Public information pages use semantic keys so copy and presentation stay separate.
Object.assign(messages.fa.publicInfo ??= {}, {
    about: {
        title: 'هنر را از نزدیک‌تر ببینیم.',
        intro: 'ردّمن بستری برای کشف آثار هنری مستقل، شناخت هنرمندان و شکل‌گرفتن ارتباطی مستقیم و محترمانه میان هنرمند و علاقه‌مند به هنر است.',
        sections: {
            perspective: { title: 'نگاه ما', body: 'ما باور داریم هر اثر هنری روایتی مستقل دارد. ردّمن تلاش می‌کند این روایت‌ها را در فضایی آرام، روشن و قابل دسترس کنار هم قرار دهد.' },
            howItWorks: { title: 'چطور کار می‌کند؟', body: 'هنرمندان پس از ساخت حساب، پروفایل خود را تکمیل و آثارشان را برای بررسی ارسال می‌کنند. آثار تأییدشده در گالری عمومی قرار می‌گیرند و بازدیدکنندگان می‌توانند آن‌ها را ببینند.' },
            connection: { title: 'ارتباط انسانی', body: 'خریداران می‌توانند از صفحه یک اثر یا پروفایل هنرمند، گفت‌وگوی مستقیم را آغاز کنند. پیام‌ها و پیوست‌ها در مرکز پیام‌ها در دسترس هستند.' },
        },
    },
    help: {
        title: 'پرسش‌های رایج',
        intro: 'راهنمای کوتاه امکاناتی که اکنون در ردّمن فعال هستند.',
        sections: {
            findArtworks: { title: 'چطور آثار را پیدا کنم؟', body: 'از بخش گالری می‌توانید آثار تأییدشده را بر اساس عنوان، توضیحات یا تکنیک جست‌وجو کنید و دسته‌بندی‌ها را فیلتر کنید. فهرست آثار صفحه‌بندی شده است.' },
            becomeArtist: { title: 'چطور هنرمند شوم؟', body: 'ثبت‌نام را انتخاب کنید و نقش هنرمند را برگزینید. پس از ورود، پروفایل خود را تکمیل کنید و آثار را برای بررسی مدیر ارسال کنید. ارسال اثر به‌معنای انتشار فوری آن نیست.' },
            contactArtist: { title: 'چطور با هنرمند ارتباط بگیرم؟', body: 'برای آغاز گفت‌وگو با هنرمند، با حساب خریدار وارد شوید و در صفحه اثر یا پروفایل عمومی او گزینه «پیام مستقیم» را انتخاب کنید. گفت‌وگو در مرکز پیام‌ها برای هر دو طرف ثبت می‌شود.' },
            messagingAndPurchases: { title: 'آیا پیام‌رسانی زنده یا خرید آنلاین وجود دارد؟', body: 'گفت‌وگوی مستقیم میان خریدار و هنرمند در مرکز پیام‌ها فعال است؛ بااین‌حال خرید آنلاین، پرداخت، سبد خرید، ثبت سفارش و ارسال کالا در این نسخه ارائه نمی‌شوند.' },
            missingContent: { title: 'چرا اثر یا پروفایلی را نمی‌بینم؟', body: 'فقط آثار تأییدشده و پروفایل‌هایی که نمایش عمومی آن‌ها فعال است برای بازدیدکنندگان نمایش داده می‌شوند.' },
        },
    },
    contact: {
        title: 'ارتباط با ردّمن',
        intro: 'برای گفت‌وگو درباره یک اثر، از گزینه «پیام مستقیم» در صفحه همان اثر یا پروفایل هنرمند استفاده کنید. گفت‌وگو در مرکز پیام‌ها ثبت می‌شود.',
        sections: {
            support: { title: 'درخواست پشتیبانی', body: 'در این نسخه نشانی ایمیل، شماره تلفن یا فرم تماس عمومی مستقلی برای پشتیبانی تعریف نشده است؛ برای همین اطلاعات تماس تأییدنشده‌ای منتشر نمی‌کنیم.' },
            artworkEnquiries: { title: 'ارتباط درباره آثار', body: 'با حساب خریدار وارد شوید و از صفحه اثر یا پروفایل عمومی هنرمند گزینه «پیام مستقیم» را انتخاب کنید. می‌توانید گفت‌وگو و پیوست‌ها را در مرکز پیام‌ها پیگیری کنید.' },
        },
    },
});
Object.assign(messages.en.publicInfo ??= {}, {
    about: {
        title: 'A closer look at art.',
        intro: 'Rademan is a place to discover independent artworks, get to know artists, and build direct, respectful connections between artists and people who appreciate art.',
        sections: {
            perspective: { title: 'Our perspective', body: 'We believe every artwork has a story of its own. Rademan brings these stories together in a calm, clear, and accessible space.' },
            howItWorks: { title: 'How it works', body: 'Artists create an account, complete their profile, and submit artworks for review. Approved works appear in the public gallery for visitors to explore.' },
            connection: { title: 'Human connection', body: 'Buyers can start a direct conversation from an artwork page or an artist profile. Messages and attachments are available in the messaging centre.' },
        },
    },
    help: {
        title: 'Frequently asked questions',
        intro: 'A short guide to the features currently available on Rademan.',
        sections: {
            findArtworks: { title: 'How do I find artworks?', body: 'Use the gallery to search approved artworks by title, description, or medium, and filter by category. Artwork listings are paginated.' },
            becomeArtist: { title: 'How do I become an artist?', body: 'Choose registration and select the artist role. After signing in, complete your profile and submit artworks for administrator review. Submission does not mean immediate publication.' },
            contactArtist: { title: 'How do I contact an artist?', body: 'Sign in with a buyer account, then choose “Direct message” on the artwork page or the artist’s public profile. The conversation is recorded in the messaging centre for both parties.' },
            messagingAndPurchases: { title: 'Are live messaging or online purchases available?', body: 'Direct conversations between buyers and artists are available in the messaging centre. Online purchasing, payments, shopping carts, order placement, and shipping are not available in this version.' },
            missingContent: { title: 'Why can’t I see an artwork or profile?', body: 'Visitors can only see approved artworks and profiles whose public visibility is enabled.' },
        },
    },
    contact: {
        title: 'Contact Rademan',
        intro: 'To discuss an artwork, use “Direct message” on its page or on the artist’s public profile. The conversation will appear in the messaging centre.',
        sections: {
            support: { title: 'Support requests', body: 'This version does not provide a dedicated public support email address, phone number, or contact form, so we do not publish unverified contact details.' },
            artworkEnquiries: { title: 'Artwork enquiries', body: 'Sign in with a buyer account and choose “Direct message” on the artwork page or the artist’s public profile. You can follow the conversation and attachments in the messaging centre.' },
        },
    },
});


// Semantic labels for navigation and responsive media collection controls.
Object.assign(messages.fa.navigation ??= {}, {
    discover: 'کشف', about: 'درباره ما', help: 'راهنما', contact: 'تماس',
    profile: 'پروفایل', artistWorkspace: 'فضای هنرمند', adminWorkspace: 'مدیریت', buyerWorkspace: 'فضای خریدار',
    profilePreview: 'پیش‌نمایش پروفایل', completeProfile: 'تکمیل پروفایل',
});
Object.assign(messages.en.navigation ??= {}, {
    discover: 'Discover', about: 'About', help: 'Help', contact: 'Contact',
    profile: 'Profile', artistWorkspace: 'Artist workspace', adminWorkspace: 'Administration', buyerWorkspace: 'Buyer workspace',
    profilePreview: 'Preview profile', completeProfile: 'Complete profile',
});
Object.assign(messages.fa.mediaCollection ??= {}, {
    layouts: { grid: 'شبکه‌ای', masonry: 'آجری', list: 'فهرستی' },
    devices: { mobile: 'موبایل', tablet: 'تبلت', desktop: 'دسکتاپ' },
    groups: { artwork: 'جزئیات اثر هنری', artist: 'جزئیات هنرمند' },
    details: {
        artworkInfo: 'نمایش آیکون ورود به صفحه اثر', artworkCategory: 'دسته‌بندی', artworkTitle: 'عنوان اثر',
        artworkArtist: 'نام هنرمند', artworkPrice: 'قیمت', artistEyebrow: 'برچسب هنرمند',
        artistCity: 'شهر', artistBio: 'معرفی کوتاه', artistAction: 'لینک مشاهده پروفایل',
    },
    designs: { classic: 'کلاسیک', editorial: 'ادیتوریال', minimal: 'مینیمال' },
    designDescriptions: { classic: 'متعادل و آشنا', editorial: 'مجله‌ای و شاخص', minimal: 'خلوت و بی‌حاشیه' },
    cards: { artwork: 'کارت اثر هنری', artist: 'کارت هنرمند' },
});
Object.assign(messages.en.mediaCollection ??= {}, {
    layouts: { grid: 'Grid', masonry: 'Masonry', list: 'List' },
    devices: { mobile: 'Mobile', tablet: 'Tablet', desktop: 'Desktop' },
    groups: { artwork: 'Artwork details', artist: 'Artist details' },
    details: {
        artworkInfo: 'Show artwork entry icon', artworkCategory: 'Category', artworkTitle: 'Artwork title',
        artworkArtist: 'Artist name', artworkPrice: 'Price', artistEyebrow: 'Artist label',
        artistCity: 'City', artistBio: 'Short bio', artistAction: 'View profile link',
    },
    designs: { classic: 'Classic', editorial: 'Editorial', minimal: 'Minimal' },
    designDescriptions: { classic: 'Balanced and familiar', editorial: 'Editorial and expressive', minimal: 'Quiet and reduced' },
    cards: { artwork: 'Artwork card', artist: 'Artist card' },
});


// Shared form, feedback, and upload vocabulary.
Object.assign(messages.fa.common ??= {}, {
    search: 'جست‌وجو', searchPlaceholder: 'جست‌وجو…', errorTitle: 'مشکلی پیش آمد',
    permissionDenied: 'دسترسی مجاز نیست', retry: 'تلاش دوباره',
    uploading: 'در حال بارگذاری', uploadComplete: 'بارگذاری انجام شد', uploadFailed: 'بارگذاری ناموفق بود',
});
Object.assign(messages.en.common ??= {}, {
    search: 'Search', searchPlaceholder: 'Search…', errorTitle: 'Something went wrong',
    permissionDenied: 'Access denied', retry: 'Try again',
    uploading: 'Uploading', uploadComplete: 'Upload complete', uploadFailed: 'Upload failed',
});
Object.assign(messages.fa.mediaCollection.details, { artistName: 'نام هنرمند' });
Object.assign(messages.en.mediaCollection.details, { artistName: 'Artist name' });


// Home page editorial labels and step copy.
Object.assign(messages.fa.home ??= {}, {
    steps: {
        discovery: { title: 'کشف', description: 'در میان آثار تأییدشده جست‌وجو کنید و مسیرهای تازه‌ای برای دیدن پیدا کنید.' },
        getToKnow: { title: 'شناخت', description: 'با هنرمندان مستقل، نگاه شخصی و جهان تصویری آن‌ها آشنا شوید.' },
        connection: { title: 'ارتباط', description: 'برای گفت‌وگو درباره یک اثر یا هنرمند، مسیر ارتباط را آغاز کنید.' },
    },
    brandDiscoverConnect: 'RADEMAN / DISCOVER & CONNECT',
    artPeopleStories: 'ART / PEOPLE / STORIES',
    recentArtworksDescription: 'آثاری که به‌تازگی برای نمایش عمومی تأیید شده‌اند.',
    artistSpotlight: 'ARTIST SPOTLIGHT / هنرمند منتخب',
    featuredArtist: 'هنرمند منتخب',
    brandPeople: 'RADEMAN / PEOPLE',
    selectionLabel: 'SELECTION / {{number}}',
    selectedVoicesEyebrow: 'SELECTED VOICES',
    becomePartOfStory: 'BECOME PART OF THE STORY',
});
Object.assign(messages.en.home ??= {}, {
    steps: {
        discovery: { title: 'Discover', description: 'Explore approved artworks and find new paths through the gallery.' },
        getToKnow: { title: 'Get to know', description: 'Meet independent artists and discover their perspectives and visual worlds.' },
        connection: { title: 'Connect', description: 'Start a conversation about an artwork or an artist.' },
    },
    brandDiscoverConnect: 'RADEMAN / DISCOVER & CONNECT',
    artPeopleStories: 'ART / PEOPLE / STORIES',
    recentArtworksDescription: 'Recently approved artworks available for public viewing.',
    artistSpotlight: 'ARTIST SPOTLIGHT / Featured artist',
    featuredArtist: 'Featured artist',
    brandPeople: 'RADEMAN / PEOPLE',
    selectionLabel: 'SELECTION / {{number}}',
    selectedVoicesEyebrow: 'SELECTED VOICES',
    becomePartOfStory: 'BECOME PART OF THE STORY',
});


// Workspace, authentication loading, artist profile, and moderation vocabulary.
Object.assign(messages.fa.navigation ??= {}, {
    adminWorkspace: 'مدیریت', artistWorkspace: 'فضای هنرمند', buyerWorkspace: 'فضای خریدار',
});
Object.assign(messages.en.navigation ??= {}, {
    adminWorkspace: 'Administration', artistWorkspace: 'Artist workspace', buyerWorkspace: 'Buyer workspace',
});
Object.assign(messages.fa.auth ??= {}, {
    preparingForm: 'در حال آماده‌سازی فرم حساب کاربری',
    checkingSession: 'در حال بررسی نشست کاربری…',
    checkingPermissions: 'در حال بررسی سطح دسترسی…',
});
Object.assign(messages.en.auth ??= {}, {
    preparingForm: 'Preparing your account form',
    checkingSession: 'Checking your session…',
    checkingPermissions: 'Checking your access permissions…',
});
Object.assign(messages.fa.common ??= {}, { loadingPage: 'در حال آماده‌سازی صفحه…' });
Object.assign(messages.en.common ??= {}, { loadingPage: 'Preparing page…' });
Object.assign(messages.fa.artist ??= {}, {
    profileAccessDenied: 'حساب فعلی اجازه مدیریت این پروفایل را ندارد.',
    profileLoadFailed: 'دریافت پروفایل هنرمند انجام نشد. می‌توانید دوباره تلاش کنید.',
});
Object.assign(messages.en.artist ??= {}, {
    profileAccessDenied: 'This account cannot manage this profile.',
    profileLoadFailed: 'Could not load the artist profile. Please try again.',
});
Object.assign(messages.fa.admin ??= {}, {
    status: { pendingReview: 'در انتظار بررسی', approved: 'تأییدشده', changesRequested: 'نیازمند اصلاح', rejected: 'ردشده' },
    roles: { buyer: 'خریدار', artist: 'هنرمند', admin: 'مدیر' },
});
Object.assign(messages.en.admin ??= {}, {
    status: { pendingReview: 'Pending review', approved: 'Approved', changesRequested: 'Changes requested', rejected: 'Rejected' },
    roles: { buyer: 'Buyer', artist: 'Artist', admin: 'Administrator' },
});

Object.assign(messages.fa.common.brand, { discoverIndependentArt: 'ردّمن · کشف هنر مستقل' });
Object.assign(messages.en.common.brand, { discoverIndependentArt: 'Rademan · Discover independent art' });

Object.assign(messages.fa.common ??= {}, {
    actionsMenu: 'اقدامات', previous: 'قبلی', next: 'بعدی',
    pagination: { ...(messages.fa.common.pagination ?? {}), label: 'صفحه‌بندی', pageNumber: 'صفحه {{number}}' },
});
Object.assign(messages.en.common ??= {}, {
    actionsMenu: 'Actions', previous: 'Previous', next: 'Next',
    pagination: { ...(messages.en.common.pagination ?? {}), label: 'Pagination', pageNumber: 'Page {{number}}' },
});

Object.assign(messages.fa.admin ??= {}, {
    loadingRecordList: 'در حال دریافت فهرست مدیریت', loadingDashboard: 'در حال دریافت پنل مدیریت',
    loadingArtworkQueue: 'در حال دریافت آثار برای بررسی', loadingMessageReports: 'در حال دریافت گزارش‌های پیام',
    loadingUsers: 'در حال دریافت کاربران', loadingEditorial: 'در حال دریافت محتوای سردبیری',
});
Object.assign(messages.en.admin ??= {}, {
    loadingRecordList: 'Loading admin records', loadingDashboard: 'Loading the admin dashboard',
    loadingArtworkQueue: 'Loading artworks for review', loadingMessageReports: 'Loading message reports',
    loadingUsers: 'Loading users', loadingEditorial: 'Loading editorial content',
});
Object.assign(messages.fa.artists ??= {}, { loadingProfile: 'در حال دریافت پروفایل هنرمند' });
Object.assign(messages.en.artists ??= {}, { loadingProfile: 'Loading artist profile' });
Object.assign(messages.fa.artworks ??= {}, { loadingArtistWorks: 'در حال دریافت آثار هنرمند', loadingArtwork: 'در حال دریافت اثر هنری' });
Object.assign(messages.en.artworks ??= {}, { loadingArtistWorks: 'Loading artist artworks', loadingArtwork: 'Loading artwork' });
Object.assign(messages.fa.collections ??= {}, { loadingCollections: 'در حال دریافت مجموعه‌ها', loadingFeaturedCollection: 'در حال دریافت مجموعه منتخب' });
Object.assign(messages.en.collections ??= {}, { loadingCollections: 'Loading collections', loadingFeaturedCollection: 'Loading featured collection' });
Object.assign(messages.fa.buyer ??= {}, { preparingWorkspace: 'در حال آماده‌سازی فضای خریدار' });
Object.assign(messages.en.buyer ??= {}, { preparingWorkspace: 'Preparing buyer workspace' });
Object.assign(messages.fa.home ??= {}, { preparingPage: 'در حال آماده‌سازی صفحه اصلی' });
Object.assign(messages.en.home ??= {}, { preparingPage: 'Preparing homepage' });
Object.assign(messages.fa.messaging ??= {}, {
    conversationCount: '{{count}} گفتگو',
    loadingConversations: 'در حال دریافت گفتگوها', loadingMessages: 'در حال دریافت پیام‌ها',
    loadingNotifications: 'در حال دریافت اعلان‌ها',
});
Object.assign(messages.en.messaging ??= {}, {
    conversationCount: '{{count}} conversations',
    loadingConversations: 'Loading conversations', loadingMessages: 'Loading messages',
    loadingNotifications: 'Loading notifications',
});
Object.assign(messages.fa.artist ??= {}, {
    loadingRecentWorks: 'در حال دریافت آثار اخیر', loadingProfileDetails: 'در حال دریافت اطلاعات پروفایل هنرمند',
    preparingWorkspace: 'در حال آماده‌سازی فضای هنرمند',
});
Object.assign(messages.en.artist ??= {}, {
    loadingRecentWorks: 'Loading recent artworks', loadingProfileDetails: 'Loading artist profile details',
    preparingWorkspace: 'Preparing artist workspace',
});

Object.assign(messages.fa.admin ??= {}, { noCollectionsYet: 'مجموعه‌ای ثبت نشده است' });
Object.assign(messages.en.admin ??= {}, { noCollectionsYet: 'No collections have been created yet' });


// Public bottom navigation labels.
Object.assign(messages.fa.navigation ??= {}, {
    reports: 'گزارش‌ها',
    signIn: 'ورود',
});
Object.assign(messages.en.navigation ??= {}, {
    reports: 'Reports',
    signIn: 'Sign in',
});


// Admin review, reporting, account, and editorial interface translations.
Object.assign(messages.fa.admin ??= {}, {
    "accountsOnThisPage": "حساب‌های این صفحه",
    "anExplanationIsRequiredToRejectAnArtworkOrRequ": "برای رد اثر یا درخواست اصلاح، نوشتن توضیح الزامی است.",
    "approveAndPublish": "تأیید و انتشار",
    "artworkCommentReports": "گزارش دیدگاه‌های آثار",
    "artworkCommentReportsAppearHereAfterSubmission": "گزارش دیدگاه‌های آثار پس از ثبت در این بخش نمایش داده می‌شوند.",
    "artworkImage": "تصویر اثر ",
    "artworkReview": "بازبینی آثار",
    "artworkReviewQueue": "صف بررسی آثار",
    "artworksAwaitingReview": "آثار در انتظار بررسی",
    "artworksInThisCollection": "اثر در مجموعه",
    "artworksInThisList": "اثر در این فهرست",
    "availableRolesAreArtistAndAdministratorBuyersReg": "نقش‌های قابل انتخاب «هنرمند» و «مدیر» هستند. ایجاد خریدار از مسیر ثبت‌نام انجام می‌شود و حذف یا تعلیق حساب پشتیبانی نمی‌شود. مدیر نمی‌تواند نقش مدیریتی حساب خودش را تغییر دهد.",
    "awaitingReview": "در انتظار بررسی",
    "briefDecisionOrReviewContext": "خلاصه تصمیم یا زمینه بررسی…",
    "cancelEditing": "انصراف از ویرایش",
    "chooseAnotherStatusToReviewPreviousDecisions": "با انتخاب وضعیت دیگر می‌توانید سوابق تصمیم‌ها را مرور کنید.",
    "chooseOneOfTheSupportedRoles": "یکی از نقش‌های پشتیبانی‌شده را انتخاب کنید.",
    "collectionArtworksUpTo30": "آثار مجموعه (حداکثر ۳۰ اثر)",
    "collectionTitle": "عنوان مجموعه",
    "collectionTitleEnglish": "عنوان مجموعه به انگلیسی",
    "collectionTitleIsRequired": "عنوان مجموعه الزامی است.",
    "commentReports": "گزارش دیدگاه‌ها",
    "configureCollectionsAndSelectFeaturedArtists": "تنظیم مجموعه‌ها و انتخاب هنرمندان برجسته",
    "confirmAdministratorPromotion": "تأیید ارتقا به مدیر",
    "confirmCommentDeletion": "حذف دیدگاه را تأیید می‌کنید؟",
    "confirmMessageDeletion": "حذف پیام را تأیید می‌کنید؟",
    "confirmUnpublishing": "تأیید توقف انتشار",
    "confirmUnpublishingThisCollection": "توقف انتشار این مجموعه را تأیید می‌کنید؟",
    "consistentTraceableModeration": "رسیدگی منظم و قابل پیگیری",
    "couldNotLoadAdminStatistics": "دریافت آمار مدیریت انجام نشد.",
    "couldNotLoadArtworksPleaseTryAgain": "دریافت آثار انجام نشد. دوباره تلاش کنید.",
    "couldNotLoadMessageReports": "دریافت گزارش‌های پیام انجام نشد.",
    "couldNotLoadReports": "دریافت گزارش‌ها انجام نشد.",
    "couldNotLoadTheArtworkReviewQueue": "دریافت صف بررسی آثار انجام نشد.",
    "couldNotLoadTheUserCount": "دریافت تعداد کاربران انجام نشد.",
    "couldNotLoadTheUserListPleaseTryAgain": "دریافت فهرست کاربران انجام نشد. دوباره تلاش کنید.",
    "dateSubmitted": "تاریخ ثبت",
    "decisionSaved": "تصمیم ثبت شد.",
    "deleteComment": "حذف دیدگاه",
    "deleteMessage": "حذف پیام",
    "dismissReport": "رد گزارش",
    "editCollection": "ویرایش مجموعه",
    "editorSIntroduction": "مقدمه سردبیر",
    "editorialIntroductionEnglish": "مقدمه سردبیر به انگلیسی",
    "featuredArtistIntroductionEnglish": "معرفی کوتاه هنرمند به انگلیسی",
    "featuredArtists": "هنرمندان منتخب",
    "featuredCollections": "مجموعه‌های منتخب",
    "featuredCollectionsAndArtists": "مجموعه‌ها و هنرمندان منتخب",
    "filterArtworkStatus": "فیلتر وضعیت آثار",
    "manageThePublishingQueueUserAccountsEditorialCol": "از اینجا صف انتشار، حساب‌های کاربری، مجموعه‌های سردبیری و گزارش‌های ایمنی را مدیریت کنید. شاخص‌ها از داده‌های واقعی سامانه دریافت می‌شوند.",
    "markReviewed": "ثبت بررسی",
    "moveDown": "انتقال به پایین",
    "moveUp": "انتقال به بالا",
    "newReportsAppearHereAfterAParticipantSubmitsThe": "گزارش‌های جدید پس از ثبت از سوی یکی از طرفین گفتگو در اینجا نمایش داده می‌شوند.",
    "noArtworksInThisStatus": "اثری در این وضعیت وجود ندارد",
    "noImage": "بدون تصویر",
    "noReportsToDisplay": "گزارش بازی وجود ندارد",
    "noUsersToDisplay": "کاربری برای نمایش وجود ندارد",
    "noteForTheArtist": "توضیح برای هنرمند",
    "onlyApprovedArtworksAndPublicProfilesAppearPubli": "فقط آثار تأییدشده و پروفایل‌های عمومی در خروجی عمومی نمایش داده می‌شوند. تغییرات انتشار ثبت رویداد می‌شوند.",
    "onlyArtworksAwaitingReviewCanBeActionedRejection": "فقط آثار در انتظار بررسی قابل تصمیم‌گیری‌اند. رد اثر یا درخواست اصلاح به توضیح نیاز دارد.",
    "openSection": "ورود به بخش",
    "operationalMetrics": "شاخص‌های عملیاتی",
    "optionalMaximum2000Characters": "اختیاری؛ حداکثر ۲۰۰۰ نویسه.",
    "publishCollection": "انتشار مجموعه",
    "recordPublishingDecisionsWithExplanationsManageRo": "تصمیم‌های انتشار را همراه با توضیح ثبت کنید، نقش‌ها را با دقت مدیریت کنید و گزارش‌های ایمنی را از مسیر اختصاصی بررسی کنید.",
    "recordedNote": "یادداشت ثبت‌شده:",
    "refreshMetrics": "به‌روزرسانی آمار",
    "rejectArtwork": "رد اثر",
    "reportDetails": "شرح گزارش",
    "reportNumber": "گزارش شماره",
    "reportedBy": "گزارش‌دهنده:",
    "reportedComment": "دیدگاه گزارش‌شده",
    "reportedContent": "محتوای مورد گزارش",
    "reportsOnThisPage": "گزارش‌های این صفحه",
    "requestChanges": "درخواست اصلاح",
    "requiredForRejectionOrRevisionRequestsMaximum20": "برای رد اثر یا درخواست اصلاح الزامی است؛ حداکثر ۲۰۰۰ نویسه.",
    "reviewAccountsAndManagePermittedRoles": "مرور حساب‌ها و مدیریت نقش‌های مجاز در سامانه",
    "reviewAndPublishingQueue": "صف بررسی و انتشار",
    "reviewArtwork": "رفتن به بررسی اثر",
    "reviewCommentsReportedOnArtworkPages": "بررسی دیدگاه‌های گزارش‌شده در صفحه آثار",
    "reviewNoteOptional": "یادداشت رسیدگی (اختیاری)",
    "reviewQueuePublicationDecisionsAndRevisionOrReje": "صف انتظار، تصمیم‌های انتشار و سوابق اصلاح یا رد آثار",
    "reviewReportsAndFlaggedContent": "رسیدگی به گزارش‌ها و بررسی محتوای علامت‌گذاری‌شده",
    "reviewReportsInTheContextOfTheCommentAndArtwor": "گزارش‌ها را با توجه به متن دیدگاه و زمینه اثر بررسی کنید. حذف دیدگاه پس از تأیید نهایی انجام می‌شود و سابقه رسیدگی ثبت خواهد شد.",
    "reviewReportsInTheContextOfTheirConversationsDe": "گزارش‌ها را با توجه به زمینه گفتگو بررسی کنید. حذف پیام یک اقدام برگشت‌ناپذیر در این پنل است و پیش از اجرا تأیید جداگانه می‌خواهد.",
    "saveAndPublish": "ذخیره و انتشار",
    "saveChanges": "ثبت تغییر",
    "saveFeaturedArtists": "ذخیره هنرمندان منتخب",
    "saveOrder": "ذخیره ترتیب",
    "savedCollections": "مجموعه‌های ثبت‌شده",
    "selectARole": "انتخاب نقش",
    "selectionsAppearOnTheHomepageInTheOrderYouChoo": "انتخاب‌ها به ترتیب انتخاب شما در صفحه اصلی نمایش داده می‌شوند. بازه انتشار از طریق API قابل تنظیم است.",
    "shortEditorialIntroduction": "معرفی کوتاه سردبیر",
    "shortIntroduction": "معرفی کوتاه ",
    "someInformationCouldNotBeLoaded": "بخشی از اطلاعات دریافت نشد",
    "startReviewingArtworks": "شروع بررسی آثار",
    "theCommentTextHasBeenDeleted": "متن دیدگاه حذف شده است.",
    "theCommentWillBeHiddenFromUsersAndTheActionWi": "متن دیدگاه برای کاربران پنهان می‌شود و اقدام در سابقه رسیدگی ثبت خواهد شد.",
    "theMessageTextHasBeenDeleted": "متن پیام حذف شده است.",
    "theRelatedMessageIsUnavailable": "متن پیام مرتبط در دسترس نیست.",
    "theSelectionOrderDeterminesTheArtworkOrderInThe": "ترتیب انتخاب، ترتیب نمایش آثار در مجموعه خواهد بود.",
    "theServerDidNotAuthorizeChangingThisAccountSRo": "سرور اجازه تغییر نقش این حساب را نداد.",
    "theServerDidNotAuthorizeThisAction": "سرور اجازه انجام این عملیات را نداد.",
    "thisAccountCannotAccessTheArtworkReviewQueue": "این حساب اجازه مشاهده صف بررسی آثار را ندارد.",
    "thisAccountCannotViewUsers": "این حساب اجازه مشاهده کاربران را ندارد.",
    "thisActionDeletesTheReportedMessageContinueOnly": "این اقدام پیام گزارش‌شده را حذف می‌کند. فقط در صورت احراز تخلف آن را ادامه دهید.",
    "thisChangeGrantsAdministratorAccessAndEnablesMan": "این تغییر دسترسی مدیریتی می‌دهد و امکان مدیریت کاربران و محتوای سامانه را فعال می‌کند. آیا ارتقا را تأیید می‌کنید؟",
    "thisCollectionWillBeRemovedFromThePublicFeature": "این مجموعه از صفحه عمومی مجموعه‌های منتخب خارج می‌شود؛ محتوای آن حذف نخواهد شد.",
    "thisIsTheCurrentAdministratorAccountYouCannotCh": "این حساب مدیر فعلی است؛ تغییر نقش حساب خودتان از این صفحه امکان‌پذیر نیست.",
    "totalAccounts": "کل حساب‌ها",
    "totalArtworksAwaitingAPublishingDecision": "تعداد کل آثار منتظر تصمیم انتشار",
    "totalRegisteredAccounts": "تعداد کل حساب‌های ثبت‌شده",
    "totalReports": "کل گزارش‌ها",
    "totalReportsSubmittedForReview": "مجموع گزارش‌های ثبت‌شده برای رسیدگی",
    "unknownArtist": "هنرمند نامشخص",
    "userAccounts": "حساب‌های کاربری",
    "userManagement": "مدیریت کاربران",
    "viewAccountsAndManagePermittedRolesPromotingAnA": "فهرست حساب‌ها و مدیریت نقش‌های مجاز. ارتقای هر حساب به مدیر، مرحله تأیید جداگانه دارد.",
    "viewArtwork": "مشاهده اثر",
    "viewQueue": "مشاهده صف",
    "yesDeleteComment": "بله، حذف دیدگاه",
    "yesDeleteMessage": "بله، حذف پیام",
    "youDoNotHavePermissionToAccessCommentReports": "دسترسی به گزارش‌های دیدگاه مجاز نیست.",
    "youDoNotHavePermissionToAccessMessageReports": "دسترسی به گزارش‌های پیام مجاز نیست."
});
Object.assign(messages.en.admin ??= {}, {
    "accountsOnThisPage": "Accounts on this page",
    "anExplanationIsRequiredToRejectAnArtworkOrRequ": "An explanation is required to reject an artwork or request revisions.",
    "approveAndPublish": "Approve and publish",
    "artworkCommentReports": "Artwork comment reports",
    "artworkCommentReportsAppearHereAfterSubmission": "Artwork comment reports appear here after submission.",
    "artworkImage": "Artwork image ",
    "artworkReview": "Artwork review",
    "artworkReviewQueue": "Artwork review queue",
    "artworksAwaitingReview": "Artworks awaiting review",
    "artworksInThisCollection": "artworks in this collection",
    "artworksInThisList": "artworks in this list",
    "availableRolesAreArtistAndAdministratorBuyersReg": "Available roles are Artist and Administrator. Buyers register through the public sign-up flow. Account deletion and suspension are not supported. Administrators cannot change their own role.",
    "awaitingReview": "Awaiting review",
    "briefDecisionOrReviewContext": "Brief decision or review context…",
    "cancelEditing": "Cancel editing",
    "chooseAnotherStatusToReviewPreviousDecisions": "Choose another status to review previous decisions.",
    "chooseOneOfTheSupportedRoles": "Choose one of the supported roles.",
    "collectionArtworksUpTo30": "Collection artworks (up to 30)",
    "collectionTitle": "Collection title",
    "collectionTitleEnglish": "Collection title (English)",
    "collectionTitleIsRequired": "Collection title is required.",
    "commentReports": "Comment reports",
    "configureCollectionsAndSelectFeaturedArtists": "Configure collections and select featured artists",
    "confirmAdministratorPromotion": "Confirm administrator promotion",
    "confirmCommentDeletion": "Confirm comment deletion?",
    "confirmMessageDeletion": "Confirm message deletion?",
    "confirmUnpublishing": "Confirm unpublishing",
    "confirmUnpublishingThisCollection": "Confirm unpublishing this collection?",
    "consistentTraceableModeration": "Consistent, traceable moderation",
    "couldNotLoadAdminStatistics": "Could not load admin statistics.",
    "couldNotLoadArtworksPleaseTryAgain": "Could not load artworks. Please try again.",
    "couldNotLoadMessageReports": "Could not load message reports.",
    "couldNotLoadReports": "Could not load reports.",
    "couldNotLoadTheArtworkReviewQueue": "Could not load the artwork review queue.",
    "couldNotLoadTheUserCount": "Could not load the user count.",
    "couldNotLoadTheUserListPleaseTryAgain": "Could not load the user list. Please try again.",
    "dateSubmitted": "Date submitted",
    "decisionSaved": "Decision saved.",
    "deleteComment": "Delete comment",
    "deleteMessage": "Delete message",
    "dismissReport": "Dismiss report",
    "editCollection": "Edit collection",
    "editorSIntroduction": "Editor’s introduction",
    "editorialIntroductionEnglish": "Editorial introduction (English)",
    "featuredArtistIntroductionEnglish": "Featured artist introduction (English)",
    "featuredArtists": "Featured artists",
    "featuredCollections": "Featured collections",
    "featuredCollectionsAndArtists": "Featured collections and artists",
    "filterArtworkStatus": "Filter artwork status",
    "manageThePublishingQueueUserAccountsEditorialCol": "Manage the publishing queue, user accounts, editorial collections, and safety reports. Metrics are sourced from live application data.",
    "markReviewed": "Mark reviewed",
    "moveDown": "Move down",
    "moveUp": "Move up",
    "newReportsAppearHereAfterAParticipantSubmitsThe": "New reports appear here after a participant submits them.",
    "noArtworksInThisStatus": "No artworks in this status",
    "noImage": "No image",
    "noReportsToDisplay": "No reports to display",
    "noUsersToDisplay": "No users to display",
    "noteForTheArtist": "Note for the artist",
    "onlyApprovedArtworksAndPublicProfilesAppearPubli": "Only approved artworks and public profiles appear publicly. Publishing changes are recorded.",
    "onlyArtworksAwaitingReviewCanBeActionedRejection": "Only artworks awaiting review can be actioned. Rejections and revision requests require an explanation.",
    "openSection": "Open section",
    "operationalMetrics": "Operational metrics",
    "optionalMaximum2000Characters": "Optional; maximum 2,000 characters.",
    "publishCollection": "Publish collection",
    "recordPublishingDecisionsWithExplanationsManageRo": "Record publishing decisions with explanations, manage roles carefully, and review safety reports in their dedicated area.",
    "recordedNote": "Recorded note:",
    "refreshMetrics": "Refresh metrics",
    "rejectArtwork": "Reject artwork",
    "reportDetails": "Report details",
    "reportNumber": "Report number",
    "reportedBy": "Reported by:",
    "reportedComment": "Reported comment",
    "reportedContent": "Reported content",
    "reportsOnThisPage": "Reports on this page",
    "requestChanges": "Request changes",
    "requiredForRejectionOrRevisionRequestsMaximum20": "Required for rejection or revision requests; maximum 2,000 characters.",
    "reviewAccountsAndManagePermittedRoles": "Review accounts and manage permitted roles",
    "reviewAndPublishingQueue": "Review and publishing queue",
    "reviewArtwork": "Review artwork",
    "reviewCommentsReportedOnArtworkPages": "Review comments reported on artwork pages",
    "reviewNoteOptional": "Review note (optional)",
    "reviewQueuePublicationDecisionsAndRevisionOrReje": "Review queue, publication decisions, and revision or rejection history",
    "reviewReportsAndFlaggedContent": "Review reports and flagged content",
    "reviewReportsInTheContextOfTheCommentAndArtwor": "Review reports in the context of the comment and artwork. Comments are deleted only after final confirmation, and the action is recorded.",
    "reviewReportsInTheContextOfTheirConversationsDe": "Review reports in the context of their conversations. Deleting a message is irreversible and requires separate confirmation.",
    "saveAndPublish": "Save and publish",
    "saveChanges": "Save changes",
    "saveFeaturedArtists": "Save featured artists",
    "saveOrder": "Save order",
    "savedCollections": "Saved collections",
    "selectARole": "Select a role",
    "selectionsAppearOnTheHomepageInTheOrderYouChoo": "Selections appear on the homepage in the order you choose. Publication windows can be configured through the API.",
    "shortEditorialIntroduction": "Short editorial introduction",
    "shortIntroduction": "Short introduction: ",
    "someInformationCouldNotBeLoaded": "Some information could not be loaded",
    "startReviewingArtworks": "Start reviewing artworks",
    "theCommentTextHasBeenDeleted": "The comment text has been deleted.",
    "theCommentWillBeHiddenFromUsersAndTheActionWi": "The comment will be hidden from users and the action will be recorded.",
    "theMessageTextHasBeenDeleted": "The message text has been deleted.",
    "theRelatedMessageIsUnavailable": "The related message is unavailable.",
    "theSelectionOrderDeterminesTheArtworkOrderInThe": "The selection order determines the artwork order in the collection.",
    "theServerDidNotAuthorizeChangingThisAccountSRo": "The server did not authorize changing this account’s role.",
    "theServerDidNotAuthorizeThisAction": "The server did not authorize this action.",
    "thisAccountCannotAccessTheArtworkReviewQueue": "This account cannot access the artwork review queue.",
    "thisAccountCannotViewUsers": "This account cannot view users.",
    "thisActionDeletesTheReportedMessageContinueOnly": "This action deletes the reported message. Continue only when a violation has been confirmed.",
    "thisChangeGrantsAdministratorAccessAndEnablesMan": "This change grants administrator access and enables management of users and site content. Confirm this promotion?",
    "thisCollectionWillBeRemovedFromThePublicFeature": "This collection will be removed from the public featured collections page. Its content will not be deleted.",
    "thisIsTheCurrentAdministratorAccountYouCannotCh": "This is the current administrator account. You cannot change your own role here.",
    "totalAccounts": "Total accounts",
    "totalArtworksAwaitingAPublishingDecision": "Total artworks awaiting a publishing decision",
    "totalRegisteredAccounts": "Total registered accounts",
    "totalReports": "Total reports",
    "totalReportsSubmittedForReview": "Total reports submitted for review",
    "unknownArtist": "Unknown artist",
    "userAccounts": "User accounts",
    "userManagement": "User management",
    "viewAccountsAndManagePermittedRolesPromotingAnA": "View accounts and manage permitted roles. Promoting an account to administrator requires a separate confirmation.",
    "viewArtwork": "View artwork",
    "viewQueue": "View queue",
    "yesDeleteComment": "Yes, delete comment",
    "yesDeleteMessage": "Yes, delete message",
    "youDoNotHavePermissionToAccessCommentReports": "You do not have permission to access comment reports.",
    "youDoNotHavePermissionToAccessMessageReports": "You do not have permission to access message reports."
});

// Buyer onboarding step labels.
Object.assign(messages.fa.buyer ??= {}, {
    steps: { discover: '۰۱ / کشف', connect: '۰۲ / ارتباط', continue: '۰۳ / ادامه' },
});
Object.assign(messages.en.buyer ??= {}, {
    steps: { discover: '01 / Discover', connect: '02 / Connect', continue: '03 / Continue' },
});


// Compatibility alias used by shared controls.
Object.assign(messages.fa.common ??= {}, { cancel: 'لغو' });
Object.assign(messages.en.common ??= {}, { cancel: 'Cancel' });


// Explicit theme and breadcrumb labels used by route metadata.
Object.assign(messages.fa.navigation ??= {}, {
    themeDark: 'تیره',
    themeLight: 'روشن',
    themeSystem: 'هماهنگ با دستگاه',
    artworkDetails: 'جزئیات اثر',
    artistProfile: 'پروفایل هنرمند',
    collectionDetails: 'جزئیات مجموعه',
    unauthorized: 'دسترسی غیرمجاز',
    pageNotFound: 'این صفحه پیدا نشد',
});
Object.assign(messages.en.navigation ??= {}, {
    themeDark: 'Dark',
    themeLight: 'Light',
    themeSystem: 'System default',
    artworkDetails: 'Artwork details',
    artistProfile: 'Artist profile',
    collectionDetails: 'Collection details',
    unauthorized: 'Unauthorized',
    pageNotFound: 'Page not found',
});

Object.assign(messages.fa.navigation ??= {}, {
    profilePreviewShort: 'پیش‌نمایش',
    completeProfileShort: 'تکمیل',
});
Object.assign(messages.en.navigation ??= {}, {
    profilePreviewShort: 'Preview',
    completeProfileShort: 'Complete',
});

Object.assign(messages.fa.artist ??= {}, {
    profileReady: 'پروفایل هنرمند شما آماده است.',
    completeProfilePrompt: 'برای شروع، پروفایل هنرمند خود را تکمیل کنید.',
    publicProfilePreview: 'پیش‌نمایش پروفایل عمومی',
    privateProfilePreview: 'پیش‌نمایش خصوصی پروفایل',
    categoryHasNoArtworks: 'در این دسته اثری بارگذاری نشده',
    noArtworksYet: 'هنوز اثری برای نمایش وجود ندارد',
    profileUnavailable: 'پروفایل در دسترس نیست',
});
Object.assign(messages.en.artist ??= {}, {
    profileReady: 'Your artist profile is ready.',
    completeProfilePrompt: 'Complete your artist profile to get started.',
    publicProfilePreview: 'Preview public profile',
    privateProfilePreview: 'Preview private profile',
    categoryHasNoArtworks: 'No artworks have been uploaded in this category',
    noArtworksYet: 'There are no artworks to display yet',
    profileUnavailable: 'Profile unavailable',
});
Object.assign(messages.fa.admin ??= {}, {
    emptyReviewQueue: 'در حال حاضر اثری در صف بررسی نیست.',
    reviewQueueSampleUnavailable: 'نمونه‌ای از صف بررسی در دسترس نیست.',
    editCollection: 'ویرایش مجموعه',
    createCollection: 'ایجاد مجموعه تازه',
    saveDraft: 'ذخیره پیش‌نویس',
    published: 'منتشرشده',
    draft: 'پیش‌نویس',
});
Object.assign(messages.en.admin ??= {}, {
    emptyReviewQueue: 'There are no artworks waiting for review.',
    reviewQueueSampleUnavailable: 'A review queue sample is currently unavailable.',
    editCollection: 'Edit collection',
    createCollection: 'Create a new collection',
    saveDraft: 'Save draft',
    published: 'Published',
    draft: 'Draft',
});
Object.assign(messages.fa.artworks ??= {}, {
    accessDenied: 'دسترسی به این اثر مجاز نیست',
    unavailable: 'اثر در دسترس نیست',
    accessDeniedDescription: 'سرور اجازه مشاهده این اثر را صادر نکرد.',
    unavailableDescription: 'این اثر وجود ندارد یا هنوز برای نمایش عمومی تأیید نشده است.',
    availabilityAvailable: 'قابل استعلام',
    availabilitySold: 'فروخته‌شده',
    availabilityNotForSale: 'برای فروش نیست',
});
Object.assign(messages.en.artworks ??= {}, {
    accessDenied: 'You are not allowed to view this artwork',
    unavailable: 'Artwork unavailable',
    accessDeniedDescription: 'The server did not authorize access to this artwork.',
    unavailableDescription: 'This artwork does not exist or has not been approved for public display.',
    availabilityAvailable: 'Available on request',
    availabilitySold: 'Sold',
    availabilityNotForSale: 'Not for sale',
});

Object.assign(messages.fa.common ??= {}, {
    signOutFailed: 'خروج انجام نشد. اتصال را بررسی کنید.',
});
Object.assign(messages.en.common ??= {}, {
    signOutFailed: 'Could not sign out. Check your connection.',
});

Object.assign(messages.fa.artworks ??= {}, {
    statusGuidance: {
        pendingReview: 'اثر ثبت شده و در انتظار بررسی مدیر است. تا زمان تأیید، در گالری عمومی نمایش داده نمی‌شود.',
        approved: 'اثر تأیید شده است. اگر پروفایل شما عمومی باشد، در پورتفولیوی عمومی نمایش داده می‌شود.',
        rejected: 'این اثر رد شده است. بازخورد مدیر را بخوانید و در صورت امکان، پس از ویرایش دوباره ارسال کنید.',
        changesRequested: 'مدیر برای این اثر اصلاحاتی درخواست کرده است. بازخورد را بررسی کنید، اثر را ویرایش کنید و دوباره برای بررسی بفرستید.',
        default: 'وضعیت این اثر از سوی سرور تعیین شده است.',
    },
});
Object.assign(messages.en.artworks ??= {}, {
    statusGuidance: {
        pendingReview: 'Your artwork has been submitted and is waiting for administrator review. It will not appear in the public gallery until approved.',
        approved: 'Your artwork has been approved. If your profile is public, it will appear in your public portfolio.',
        rejected: 'This artwork was rejected. Review the administrator feedback and, if possible, edit and resubmit it.',
        changesRequested: 'The administrator requested changes to this artwork. Review the feedback, edit your artwork, and resubmit it for review.',
        default: 'The artwork status is determined by the server.',
    },
});

Object.assign(messages.fa.common ??= {}, {
    saving: 'در حال ذخیره…',
});
Object.assign(messages.en.common ??= {}, {
    saving: 'Saving…',
});
Object.assign(messages.fa.auth ??= {}, {
    checkYourLoginDetails: 'لطفاً اطلاعات ورود را بررسی کنید.',
});
Object.assign(messages.en.auth ??= {}, {
    checkYourLoginDetails: 'Please check your sign-in details.',
});
Object.assign(messages.fa.artworks ??= {}, {
    artworkSaved: 'اثر ذخیره شد.',
    couldNotLoadArtworksTryAgain: 'دریافت آثار انجام نشد. دوباره تلاش کنید.',
});
Object.assign(messages.en.artworks ??= {}, {
    artworkSaved: 'Artwork saved.',
    couldNotLoadArtworksTryAgain: 'Could not load artworks. Please try again.',
});
Object.assign(messages.fa.admin ??= {}, {
    moderationDecisionSaved: 'تصمیم ثبت شد.',
    moderationDecisionFailed: 'ثبت تصمیم انجام نشد.',
    userRoleUpdated: 'نقش کاربر به‌روزرسانی شد.',
    userRoleUpdateFailed: 'تغییر نقش کاربر انجام نشد.',
});
Object.assign(messages.en.admin ??= {}, {
    moderationDecisionSaved: 'Decision saved.',
    moderationDecisionFailed: 'Could not save the decision.',
    userRoleUpdated: 'User role updated.',
    userRoleUpdateFailed: 'Could not update the user role.',
});


// API failures are represented by semantic keys; server prose is never UI copy.
Object.assign(messages.fa, {
    errors: {
        unauthorized: 'برای ادامه وارد حساب کاربری شوید.',
        forbidden: 'اجازه انجام این عملیات را ندارید.',
        notFound: 'مورد درخواستی پیدا نشد.',
        validation: 'اطلاعات واردشده معتبر نیست.',
        rateLimited: 'تعداد درخواست‌ها بیش از حد مجاز است. کمی بعد دوباره تلاش کنید.',
        server: 'خطایی در سرور رخ داد. دوباره تلاش کنید.',
        network: 'ارتباط با سرور برقرار نشد.',
        request: 'انجام درخواست ممکن نشد.',
    },
    validation: { ...messages.fa.validation, invalid: 'مقدار واردشده معتبر نیست.' },
});
Object.assign(messages.en, {
    errors: {
        unauthorized: 'Sign in to continue.',
        forbidden: 'You are not allowed to perform this action.',
        notFound: 'The requested item could not be found.',
        validation: 'The submitted information is invalid.',
        rateLimited: 'Too many requests. Please try again later.',
        server: 'A server error occurred. Please try again.',
        network: 'Could not connect to the server.',
        request: 'The request could not be completed.',
    },
    validation: { ...messages.en.validation, invalid: 'Enter a valid value.' },
});

// Stable keys returned by the API; keep server responses locale-independent.
Object.assign(messages.fa.admin ??= {}, {
        commentReportReviewed: "گزارش دیدگاه بررسی شد.",
        artworkNotInReviewQueue: "این اثر در صف بررسی نیست و امکان تصمیم‌گیری درباره آن وجود ندارد.",
        artworkAlreadyReviewed: "این اثر هم‌زمان توسط مدیر دیگری بررسی شده است.",
        artworkApproved: "اثر تأیید و در کاتالوگ عمومی منتشر شد.",
        artworkRejected: "اثر رد شد.",
        artworkChangesRequested: "درخواست اصلاح برای هنرمند ثبت شد.",
        collectionCreated: "مجموعه ایجاد شد.",
        collectionUpdated: "مجموعه به‌روزرسانی شد.",
        collectionPublished: "مجموعه منتشر شد.",
        collectionUnpublished: "انتشار مجموعه متوقف شد.",
        collectionOrderSaved: "ترتیب مجموعه‌ها ثبت شد.",
        featuredArtistsSaved: "انتخاب هنرمندان ویژه ذخیره شد.",
        messageReportReviewed: "گزارش بررسی شد.",
        cannotRemoveOwnAdminRole: "نمی‌توانید نقش مدیر حساب خود را حذف کنید.",
        userRoleUpdated: "نقش کاربر به‌روزرسانی شد.",
});
Object.assign(messages.fa.artworks ??= {}, {
        submittedForReview: "اثر برای بررسی مدیر ثبت شد.",
        updatedAndResubmitted: "اثر ویرایش شد و دوباره در صف بررسی قرار گرفت.",
        commentRequired: "متن دیدگاه نمی‌تواند خالی باشد.",
        replyMustTargetTopLevelComment: "پاسخ باید به یک دیدگاه اصلی از همین اثر متصل باشد.",
        invalidParentComment: "دیدگاه والد معتبر نیست.",
        commentPosted: "دیدگاه ثبت شد.",
        commentDeleted: "دیدگاه حذف شد.",
        reportSubmitted: "گزارش شما ثبت شد.",
});
Object.assign(messages.fa.auth ??= {}, {
        accountCreated: "حساب کاربری با موفقیت ایجاد شد.",
        invalidCredentials: "ایمیل یا گذرواژه صحیح نیست.",
        signedIn: "با موفقیت وارد شدید.",
        signedOut: "از حساب کاربری خارج شدید.",
});
Object.assign(messages.fa.messaging ??= {}, {
        artworkReferencesUnavailable: "ارجاع اثر تا زمان به‌روزرسانی پایگاه داده در دسترس نیست.",
        artworkNotOwnedByArtist: "این اثر متعلق به هنرمند این گفتگو نیست.",
        messageDeleted: "پیام حذف شد.",
        readStatusUpdated: "وضعیت خواندن گفتگو به‌روزرسانی شد.",
        attachmentSaveFailed: "ذخیره فایل پیوست انجام نشد. دوباره تلاش کنید.",
        userBlocked: "این کاربر مسدود شد.",
        userUnblocked: "مسدودسازی برداشته شد.",
});
Object.assign(messages.fa.artist ??= {}, {
        profileSaved: "پروفایل هنرمند ذخیره شد.",
        profileUpdated: "پروفایل هنرمند به‌روزرسانی شد.",
});
Object.assign(messages.fa.notifications ??= {}, {
        markedAsRead: "اعلان خوانده شد.",
        preferenceRequired: "حداقل یک تنظیم اعلان باید ارسال شود.",
        noPreferencesToUpdate: "تنظیمی برای به‌روزرسانی ارسال نشده است.",
});
Object.assign(messages.fa.validation ??= {}, {
        invalidAttachment: "فایل پیوست معتبر نیست.",
        invalidAttachmentDimensions: "ابعاد تصویر پیوست معتبر نیست.",
});
Object.assign(messages.en.admin ??= {}, {
        commentReportReviewed: "Comment report reviewed.",
        artworkNotInReviewQueue: "This artwork is no longer in the review queue.",
        artworkAlreadyReviewed: "This artwork was reviewed by another administrator.",
        artworkApproved: "Artwork approved and published in the public catalogue.",
        artworkRejected: "Artwork rejected.",
        artworkChangesRequested: "A revision request was sent to the artist.",
        collectionCreated: "Collection created.",
        collectionUpdated: "Collection updated.",
        collectionPublished: "Collection published.",
        collectionUnpublished: "Collection unpublished.",
        collectionOrderSaved: "Collection order saved.",
        featuredArtistsSaved: "Featured artists saved.",
        messageReportReviewed: "Message report reviewed.",
        cannotRemoveOwnAdminRole: "You cannot remove the administrator role from your own account.",
        userRoleUpdated: "User role updated.",
});
Object.assign(messages.en.artworks ??= {}, {
        submittedForReview: "Artwork submitted for review.",
        updatedAndResubmitted: "Artwork updated and resubmitted for review.",
        commentRequired: "Comment text is required.",
        replyMustTargetTopLevelComment: "A reply must belong to a top-level comment on this artwork.",
        invalidParentComment: "The parent comment is invalid.",
        commentPosted: "Comment posted.",
        commentDeleted: "Comment deleted.",
        reportSubmitted: "Your report has been submitted.",
});
Object.assign(messages.en.auth ??= {}, {
        accountCreated: "Account created successfully.",
        invalidCredentials: "The email or password is incorrect.",
        signedIn: "Signed in successfully.",
        signedOut: "Signed out successfully.",
});
Object.assign(messages.en.messaging ??= {}, {
        artworkReferencesUnavailable: "Artwork references are unavailable until the database is updated.",
        artworkNotOwnedByArtist: "This artwork does not belong to the artist in this conversation.",
        messageDeleted: "Message deleted.",
        readStatusUpdated: "Conversation read status updated.",
        attachmentSaveFailed: "Could not save the attachment. Please try again.",
        userBlocked: "User blocked.",
        userUnblocked: "User unblocked.",
});
Object.assign(messages.en.artist ??= {}, {
        profileSaved: "Artist profile saved.",
        profileUpdated: "Artist profile updated.",
});
Object.assign(messages.en.notifications ??= {}, {
        markedAsRead: "Notification marked as read.",
        preferenceRequired: "At least one notification preference is required.",
        noPreferencesToUpdate: "No notification preferences were submitted for update.",
});
Object.assign(messages.en.validation ??= {}, {
        invalidAttachment: "The attachment is invalid.",
        invalidAttachmentDimensions: "The attachment image dimensions are invalid.",
});

// Remaining API validation and conversation-state keys.
Object.assign(messages.fa.admin ??= {}, {
        onlyPublicProfilesCanBeSelected: "فقط پروفایل‌های عمومی قابل انتخاب‌اند.",
        collectionsRequireApprovedPublicArtworks: "مجموعه فقط می‌تواند شامل آثار تأییدشده از هنرمندان عمومی باشد.",
});
Object.assign(messages.fa.messaging ??= {}, {
        cannotMessageYourself: "امکان شروع گفتگو با حساب خودتان وجود ندارد.",
        conversationCannotStart: "شروع گفتگو در این وضعیت امکان‌پذیر نیست.",
        conversationBlocked: "ارسال پیام در این گفتگو امکان‌پذیر نیست.",
});
Object.assign(messages.fa.validation ??= {}, {
        attachmentLimit: "برای هر پیام حداکثر پنج پیوست مجاز است.",
});
Object.assign(messages.en.admin ??= {}, {
        onlyPublicProfilesCanBeSelected: "Only public profiles can be selected.",
        collectionsRequireApprovedPublicArtworks: "Collections can only include approved artworks by artists with public profiles.",
});
Object.assign(messages.en.messaging ??= {}, {
        cannotMessageYourself: "You cannot start a conversation with your own account.",
        conversationCannotStart: "A conversation cannot be started in the current state.",
        conversationBlocked: "Messaging is unavailable in this conversation.",
});
Object.assign(messages.en.validation ??= {}, {
        attachmentLimit: "A maximum of five attachments is allowed per message.",
});
