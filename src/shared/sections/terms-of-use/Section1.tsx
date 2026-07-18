import RevealText from "@/shared/effects/RevealText";

// Terms of Use Section 1 - Hero (kicker + reveal title + effective/updated dates + quick facts)

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const CLOCK_SVG = (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const FAIR_USE_SVG = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
    </svg>
);

const IP_SVG = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
        <path
            d="M14.2 9.6c-.5-.6-1.2-.9-2-.9-1.6 0-2.9 1.4-2.9 3.3s1.3 3.3 2.9 3.3c.8 0 1.5-.3 2-.9"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const AS_IS_SVG = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 8v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="12" cy="16" r="0.9" fill="currentColor" stroke="none" />
    </svg>
);

const SCALE_SVG = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M12 3v18M8 21h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M12 5l-6 3 6 3 6-3-6-3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M3 11l3-3 3 3-3 2-3-2zM15 11l3-3 3 3-3 2-3-2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
);

const QUICK_FACTS = [
    { icon: FAIR_USE_SVG, title: "Fair use only", desc: "Use the Site lawfully — no scraping, tampering, or unauthorized access." },
    { icon: IP_SVG, title: "Content is protected", desc: "Our name, branding, and materials belong to AICE XPERT and its licensors." },
    { icon: AS_IS_SVG, title: "Provided “as is”", desc: "The Site is offered without warranties of uninterrupted or error-free use." },
    { icon: SCALE_SVG, title: "Governed by Pakistani law", desc: "Disputes fall under the exclusive jurisdiction of the courts of Lahore." },
];

export default function Section1() {
    return (
        <section className="sec-1-terms-of-use p-relative overflow-hidden pt-150 pb-80 bg-neutral-50">
            <div className="legal-hero-bg" aria-hidden="true">
                <span className="legal-hero-blob legal-hero-blob--1" />
                <span className="legal-hero-blob legal-hero-blob--2" />
                <span className="legal-hero-grid" />
            </div>

            <div className="container p-relative z-index-3">
                <div className="row g-4 align-items-end">
                    <div className="col-xxl-7 col-lg-8">
                        <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0 at_fade_anim" data-delay="0.05">
                            <span className="text-uppercase">
                                <span className="text-1">Legal</span>
                                <span className="text-2">Legal</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                        <h1 className="section-title fw-600 fz-ds-1 lh-1 reveal-text mb-15">
                            <RevealText>Terms of Use</RevealText>
                        </h1>
                        <p className="mb-3 fz-font-lg neutral-600 at_fade_anim" data-delay="0.15">
                            The rules that govern your access to and use of the AICE XPERT (Private) Limited website
                            — please read them before you browse further.
                        </p>
                        <span className="legal-readtime at_fade_anim" data-delay="0.2">
                            {CLOCK_SVG}
                            <span>~7 min read</span>
                        </span>
                    </div>
                    <div className="col-lg-4 ms-auto">
                        <div className="legal-dates border-100 rounded-2 bg-neutral-0 p-4 at_fade_anim" data-delay="0.25" data-fade-from="right">
                            <div className="d-flex justify-content-between py-2 border-bottom-100">
                                <span className="neutral-500 fz-font-md">Effective Date</span>
                                <span className="fw-600">July 18, 2026</span>
                            </div>
                            <div className="d-flex justify-content-between pt-3">
                                <span className="neutral-500 fz-font-md">Last Updated</span>
                                <span className="fw-600">July 18, 2026</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row g-3 pt-60">
                    {QUICK_FACTS.map((fact, i) => (
                        <div key={fact.title} className="col-xxl-3 col-md-6 at_fade_anim" data-delay={`${0.1 + i * 0.1}`}>
                            <div className="legal-fact hover-up border-100 rounded-2 bg-neutral-0 h-100 p-4">
                                <div className="legal-fact__icon">{fact.icon}</div>
                                <h6 className="fw-600 mt-3 mb-2">{fact.title}</h6>
                                <p className="mb-0 fz-font-md neutral-600">{fact.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
