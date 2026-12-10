import { Link } from 'react-router-dom';
import { Container, PageHeader } from '../shared/ui';
import { useLanguage } from './LanguageContext';

const pages = {
    about: {
        title: 'publicInfo.about.title',
        intro: 'publicInfo.about.intro',
        sections: ['publicInfo.about.sections.perspective', 'publicInfo.about.sections.howItWorks', 'publicInfo.about.sections.connection'],
    },
    help: {
        title: 'publicInfo.help.title',
        intro: 'publicInfo.help.intro',
        sections: ['publicInfo.help.sections.findArtworks', 'publicInfo.help.sections.becomeArtist', 'publicInfo.help.sections.contactArtist', 'publicInfo.help.sections.messagingAndPurchases', 'publicInfo.help.sections.missingContent'],
    },
    contact: {
        title: 'publicInfo.contact.title',
        intro: 'publicInfo.contact.intro',
        sections: ['publicInfo.contact.sections.support', 'publicInfo.contact.sections.artworkEnquiries'],
    },
};

export default function PublicInfoPage({ page }) {
    const { t } = useLanguage();
    const content = pages[page] ?? pages.about;

    return (
        <div className="min-h-[65vh]">
            <PageHeader title={t(content.title)} description={t(content.intro)} />
            <Container as="section" width="reading">
                <div className="divide-y divide-border border-y-2 border-ink">
                    {content.sections.map((key, index) => (
                        <section key={key} className="grid gap-3 py-7 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-8 sm:py-9">
                            <span lang="en" className="font-latin text-xs font-bold tracking-[.16em] text-terracotta-strong">0{index + 1}</span>
                            <div>
                                <h2 className="text-lg font-extrabold">{t(`${key}.title`)}</h2>
                                <p className="mt-3 text-sm leading-8 text-muted">{t(`${key}.body`)}</p>
                            </div>
                        </section>
                    ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                    <Link to="/artworks" className="inline-flex min-h-11 items-center border border-ink bg-ink px-6 py-3 text-sm font-bold text-inverse transition-colors hover:border-terracotta hover:bg-terracotta">{t('public.view-gallery')}</Link>
                    <Link to="/artists" className="inline-flex min-h-11 items-center border border-border px-5 py-3 text-sm font-bold text-ink transition-colors hover:border-terracotta hover:text-terracotta-strong">{t('public.artists')}</Link>
                </div>
            </Container>
        </div>
    );
}
