import RevealText from "@/shared/effects/RevealText";

// Careers Section 4 - Perks & Benefits

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const PERK_ICON = (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
            d="M10 1L12.4271 6.87336L18.7553 7.38197L13.9187 11.4766L15.4127 17.618L10 14.2L4.58734 17.618L6.08133 11.4766L1.24472 7.38197L7.5729 6.87336L10 1Z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
        />
    </svg>
);

const PERKS = [
    { title: "Competitive pay & equity", desc: "Salary that matches impact, plus equity for long-term team members." },
    { title: "Remote setup allowance", desc: "A budget to build a home office that works for you." },
    { title: "Flexible time off", desc: "Take the time you need to rest — we trust you to manage your schedule." },
    { title: "Learning & conference budget", desc: "Courses, certifications, and conferences, on us every year." },
    { title: "Health & wellness support", desc: "Coverage and support to keep you at your best." },
    { title: "Team retreats", desc: "We get together in person to build, plan, and celebrate wins." },
];

export default function Section4() {
    return (
        <section className="sec-4-careers pt-100 pb-120 bg-neutral-50">
            <div className="container">
                <div className="row g-4 align-items-end mb-60">
                    <div className="col-lg-7">
                        <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">perks &amp; benefits</span>
                                <span className="text-2">perks &amp; benefits</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                        <h3 className="mb-0 reveal-text">
                            <RevealText>What you get as part of the team</RevealText>
                        </h3>
                    </div>
                </div>

                <div className="row g-4">
                    {PERKS.map((perk, i) => (
                        <div key={perk.title} className="col-lg-4 col-md-6">
                            <div
                                className="d-flex gap-3 p-4 bg-neutral-0 border-100 rounded-2 h-100 hover-up at_fade_anim"
                                data-delay={`${0.05 + i * 0.05}`}
                            >
                                <span className="neutral-900 flex-shrink-0 mt-1">{PERK_ICON}</span>
                                <div>
                                    <h6 className="fw-600 mb-1">{perk.title}</h6>
                                    <p className="fz-font-md neutral-500 mb-0">{perk.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
