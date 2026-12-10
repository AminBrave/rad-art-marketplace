import { Link } from 'react-router-dom';
import { useLanguage } from '../../../shared/i18n';
import { PageHeader, SectionHeader, Container } from '../../../shared/ui';

export function BuyerDashboardHome() {
    const { t } = useLanguage();
    return (
        <div className="w-full">
            <PageHeader
                title={t("buyer.discover-art-you-love-and-continue-the-conversation")}
                description={t("buyer.explore-independent-artworks-and-artists-and-keep-your-")}
                actions={<>
                    <Link to="/artworks" className="inline-flex min-h-11 items-center justify-center rounded-control border border-transparent bg-terracotta px-4 py-2 text-sm font-bold text-inverse no-underline transition-colors hover:bg-terracotta-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">{t("buyer.explore-artworks")}</Link>
                    <Link to="/artists" className="inline-flex min-h-11 items-center justify-center rounded-control border border-border-strong bg-paper px-4 py-2 text-sm font-semibold text-ink no-underline transition-colors hover:border-terracotta hover:text-terracotta-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">{t("buyer.meet-the-artists")}</Link>
                </>}
            />

            <Container as="section" width="wide" className="space-y-7">
            <section aria-labelledby="buyer-messages-heading" className="grid gap-5 border-y border-border py-6 sm:py-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
                <div className="min-w-0">
                    <p className="text-[11px] font-extrabold tracking-[.14em] text-terracotta-strong">{t("buyer.your-connections")}</p>
                    <h2 id="buyer-messages-heading" className="mt-2 text-xl font-black text-ink">{t("buyer.direct-messages")}</h2>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">{t("buyer.keep-track-of-conversations-replies-and-attachments-in-")}</p>
                </div>
                <Link to="/dashboard/buyer/messages" className="inline-flex min-h-12 items-center justify-center gap-3 bg-ink px-5 py-3 text-sm font-bold text-inverse no-underline transition-colors hover:bg-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">{t("buyer.open-inbox")} <span aria-hidden="true">←</span></Link>
            </section>

            <section className="border-t border-border pt-6">
                <SectionHeader title={t("buyer.where-to-begin")} actions={<Link to="/artworks" className="text-sm font-bold text-terracotta-strong underline underline-offset-4">{t("buyer.go-to-gallery")}</Link>} />
                <ol className="mt-6 grid gap-6 md:grid-cols-3 md:gap-7">
                    <li className="border-t border-ink pt-4"><span className="text-xs font-extrabold tracking-[.12em] text-terracotta-strong">{t("buyer.steps.discover")}</span><h3 className="mt-3 font-bold">{t("buyer.explore-artworks-and-styles")}</h3><p className="mt-2 text-sm leading-7 text-muted">{t("buyer.browse-the-gallery-and-read-the-details-of-each-artwork")}</p></li>
                    <li className="border-t border-ink pt-4"><span className="text-xs font-extrabold tracking-[.12em] text-terracotta-strong">{t("buyer.steps.connect")}</span><h3 className="mt-3 font-bold">{t("buyer.message-an-artist")}</h3><p className="mt-2 text-sm leading-7 text-muted">{t("buyer.start-a-direct-conversation-from-an-artwork-page-or-an-")}</p></li>
                    <li className="border-t border-ink pt-4"><span className="text-xs font-extrabold tracking-[.12em] text-terracotta-strong">{t("buyer.steps.continue")}</span><h3 className="mt-3 font-bold">{t("buyer.continue-the-conversation")}</h3><p className="mt-2 text-sm leading-7 text-muted">{t("buyer.follow-new-replies-and-attachments-in-your-inbox")}</p></li>
                </ol>
            </section>
            </Container>
        </div>
    );
}
