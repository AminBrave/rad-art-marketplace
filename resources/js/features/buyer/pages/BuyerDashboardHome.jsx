import { useLanguage } from '../../../shared/i18n';
import { ButtonLink, Container, Eyebrow, ForwardIcon, Heading, SectionHeader, Text, TextLink, WorkspaceHero } from '../../../shared/ui';

// A genuine sequence, so the numbering carries meaning.
const steps = [
    { label: '۰۱ / کشف', title: 'آثار و سبک‌ها را ببینید', text: 'در گالری جست‌وجو کنید و جزئیات هر اثر را بخوانید.' },
    { label: '۰۲ / ارتباط', title: 'به هنرمند پیام بدهید', text: 'از صفحه اثر یا پروفایل عمومی هنرمند، گفت‌وگوی مستقیم را آغاز کنید.' },
    { label: '۰۳ / ادامه', title: 'گفت‌وگو را پیگیری کنید', text: 'پاسخ‌ها و پیوست‌های جدید را در صندوق پیام‌ها دنبال کنید.' },
];

export function BuyerDashboardHome() {
    const { t } = useLanguage();
    return (
        <div className="w-full space-y-7">
            <WorkspaceHero
                eyebrow={t('فضای اختصاصی خریدار')}
                title={t('هنر مورد علاقه‌تان را کشف کنید و گفت‌وگو را ادامه دهید.')}
                description={t('از میان آثار و هنرمندان مستقل جست‌وجو کنید و گفت‌وگوهای مستقیم خود را با هنرمندان در یک فضای منظم دنبال کنید.')}
                actions={<>
                    <ButtonLink to="/artworks">{t('کشف آثار هنری')}</ButtonLink>
                    <ButtonLink to="/artists" variant="outline">{t('آشنایی با هنرمندان')}</ButtonLink>
                </>}
            />

            <Container width="wide" className="space-y-7">
                <section aria-labelledby="buyer-messages-heading" className="grid gap-5 border-y border-border py-6 sm:py-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
                    <div className="grid min-w-0 gap-2">
                        <Eyebrow>{t('ارتباط‌های شما')}</Eyebrow>
                        <Heading id="buyer-messages-heading" size="lg">{t('پیام‌های مستقیم')}</Heading>
                        <Text size="sm" color="muted" className="max-w-2xl">{t('گفت‌وگوها، پاسخ‌ها و پیوست‌های خود را از یک صندوق پیام پیگیری کنید. برای شروع گفت‌وگو، از صفحه یک اثر یا پروفایل هنرمند اقدام کنید.')}</Text>
                    </div>
                    <ButtonLink to="/dashboard/buyer/messages" variant="contrast" size="lg" className="group">{t('ورود به صندوق پیام')}<ForwardIcon /></ButtonLink>
                </section>

                <section className="border-t border-border pt-6">
                    <SectionHeader eyebrow={t('شروع یک تجربه تازه')} title={t('از کجا شروع کنید؟')} actions={<TextLink to="/artworks">{t('رفتن به گالری')}</TextLink>} />
                    <ol className="mt-6 grid gap-6 md:grid-cols-3 md:gap-7">
                        {steps.map((step) => (
                            <li key={step.label} className="grid gap-2 border-t border-ink pt-4">
                                <Text as="span" size="xs" color="accent" className="font-bold">{t(step.label)}</Text>
                                <Heading as="h3" size="md">{t(step.title)}</Heading>
                                <Text size="sm" color="muted">{t(step.text)}</Text>
                            </li>
                        ))}
                    </ol>
                </section>
            </Container>
        </div>
    );
}
