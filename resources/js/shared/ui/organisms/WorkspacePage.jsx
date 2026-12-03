import { cn } from "../../../lib/utils";
import { PageHero } from "./PageHero";

/**
 * ORGANISM — WorkspacePage: the standard shell of every dashboard screen
 * (hero header + vertically spaced content), replacing the per-page
 * `<section className="min-w-0 mx-auto w-full max-w-content space-y-6">` + header pair.
 */
export function WorkspacePage({ eyebrow, title, description, actions, className, children }) {
    return (
        <section className={cn("mx-auto w-full min-w-0 max-w-content space-y-6", className)}>
            <PageHero bleed={false} eyebrow={eyebrow} title={title} description={description} actions={actions} />
            {children}
        </section>
    );
}
