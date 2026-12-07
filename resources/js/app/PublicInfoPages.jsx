import { Link } from 'react-router-dom';
import { Container, PageHeader } from '../shared/ui';
import { useLanguage } from './LanguageContext';
const pages={about:{eyebrow:'درباره ما',title:'هنر را از نزدیک‌تر ببینیم.',intro:'راد آرت بستری برای کشف آثار هنری مستقل، شناخت هنرمندان و شکل‌گرفتن ارتباطی مستقیم و محترمانه میان هنرمند و علاقه‌مند به هنر است.',sections:[['نگاه ما','ما باور داریم هر اثر هنری روایتی مستقل دارد. راد آرت تلاش می‌کند این روایت‌ها را در فضایی آرام، روشن و قابل دسترس کنار هم قرار دهد.'],['چطور کار می‌کند؟','هنرمندان پس از ساخت حساب، پروفایل خود را تکمیل و آثارشان را برای بررسی ارسال می‌کنند. آثار تأییدشده در گالری عمومی قرار می‌گیرند و بازدیدکنندگان می‌توانند آن‌ها را ببینند.'],['ارتباط انسانی','خریداران ثبت‌نام‌شده می‌توانند درباره یک اثر یا فعالیت هنرمند درخواست ارتباط خصوصی ارسال کنند. این بخش برای دریافت و پیگیری درخواست است و گفت‌وگوی زنده یا ارسال ایمیل را فراهم نمی‌کند.']]},help:{eyebrow:'راهنمای استفاده',title:'پرسش‌های رایج',intro:'راهنمای کوتاه امکاناتی که اکنون در راد آرت فعال هستند.',sections:[['چطور آثار را پیدا کنم؟','از بخش گالری می‌توانید آثار تأییدشده را بر اساس عنوان، توضیحات یا تکنیک جست‌وجو کنید و دسته‌بندی‌ها را فیلتر کنید. فهرست آثار صفحه‌بندی شده است.'],['چطور هنرمند شوم؟','ثبت‌نام را انتخاب کنید و نقش هنرمند را برگزینید. پس از ورود، پروفایل خود را تکمیل کنید و آثار را برای بررسی مدیر ارسال کنید. ارسال اثر به‌معنای انتشار فوری آن نیست.'],['چطور با هنرمند ارتباط بگیرم؟','برای ارسال درخواست ارتباط باید با حساب خریدار وارد شوید. فرم درخواست در پروفایل عمومی هنرمند یا صفحه اثر در دسترس است. درخواست در صندوق ورودی هنرمند و تاریخچه خریدار ثبت می‌شود.'],['آیا پیام‌رسانی زنده یا خرید آنلاین وجود دارد؟','خیر. امکانات فعلی شامل ثبت و پیگیری درخواست ارتباط است؛ گفت‌وگوی زنده، پرداخت، سبد خرید، سفارش و ارسال کالا در این نسخه وجود ندارند.'],['چرا اثر یا پروفایلی را نمی‌بینم؟','فقط آثار تأییدشده و پروفایل‌هایی که نمایش عمومی آن‌ها فعال است برای بازدیدکنندگان نمایش داده می‌شوند.']]},contact:{eyebrow:'تماس با ما',title:'ارتباط با راد آرت',intro:'برای ارتباط درباره یک اثر، از فرم درخواست ارتباط در صفحه همان اثر یا پروفایل هنرمند استفاده کنید. درخواست شما در فضای کاربری ثبت می‌شود.',sections:[['درخواست پشتیبانی','در این نسخه نشانی ایمیل، شماره تلفن یا فرم تماس عمومی مستقلی برای پشتیبانی تعریف نشده است؛ برای همین اطلاعات تماس تأییدنشده‌ای منتشر نمی‌کنیم.'],['ارتباط درباره آثار','اگر حساب خریدار دارید، از صفحه اثر یا پروفایل عمومی هنرمند درخواست خصوصی خود را ثبت کنید. وضعیت درخواست را می‌توانید در فضای خریدار پیگیری کنید.']]}};
export default function PublicInfoPage({ page }) {
    const { t } = useLanguage();
    const content = pages[page] ?? pages.about;

    return (
        <div className="min-h-[65vh] pb-16">
            <PageHeader
                eyebrow={t(content.eyebrow)}
                title={t(content.title)}
                description={t(content.intro)}
                bleed
                className="max-w-4xl"
                titleClassName="max-w-4xl"
                descriptionClassName="max-w-3xl"
            />
            <Container as="div" width="reading" className="pt-10 sm:pt-14">
                <div className="divide-y divide-border border-y-2 border-ink">
                    {content.sections.map(([title, body], index) => (
                        <section key={title} className="grid gap-3 py-7 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-8 sm:py-9">
                            <span lang="en" className="font-latin text-xs font-bold tracking-[.16em] text-terracotta-strong">0{index + 1}</span>
                            <div>
                                <h2 className="text-lg font-extrabold">{t(title)}</h2>
                                <p className="mt-3 text-sm leading-8 text-muted">{t(body)}</p>
                            </div>
                        </section>
                    ))}
                </div>
                <div className="mt-10 flex flex-wrap gap-3">
                    <Link to="/artworks" className="inline-flex min-h-11 items-center border border-ink bg-ink px-6 py-3 text-sm font-bold text-inverse transition-colors hover:border-terracotta hover:bg-terracotta">{t('مشاهده گالری')}</Link>
                    <Link to="/artists" className="inline-flex min-h-11 items-center border border-border px-5 py-3 text-sm font-bold text-ink transition-colors hover:border-terracotta hover:text-terracotta-strong">{t('هنرمندان')}</Link>
                </div>
            </Container>
        </div>
    );
}
