import RevealText from "@/shared/effects/RevealText";

// Careers Section 2 - Why Join Us (culture / values grid)

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const VALUE_ICONS = {
    ship: (
        <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 40 40" fill="none">
            <path d="M20 40V20H0L20 0L40 20V40H20Z" fill="currentColor" />
        </svg>
    ),
    remote: (
        <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 40 40" fill="none">
            <path d="M20 20V10L30 0H40V10L30 20H20Z" fill="currentColor" />
            <path d="M20 30V20H10L20 10L10 0H0V20H10L0 30V40H10L20 30Z" fill="currentColor" />
            <path d="M20 30L30 40H40V20H30L20 30Z" fill="currentColor" />
        </svg>
    ),
    growth: (
        <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 40 40" fill="none">
            <path d="M0 40L13.333 20L20 30L40 0V13.333L20 40H0Z" fill="currentColor" />
        </svg>
    ),
    impact: (
        <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 83 83" fill="none">
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M41.5 0H0L41.5 41.5H0L41.5 83H83L41.5 41.5H83L41.5 0Z"
                fill="currentColor"
            />
        </svg>
    ),
};

const VALUES = [
    {
        icon: VALUE_ICONS.ship,
        number: "01",
        title: "Ship real AI systems",
        desc: "Your code reaches production. We build AI applications and ML systems clients actually run — not prototypes that sit on a shelf.",
    },
    {
        icon: VALUE_ICONS.remote,
        number: "02",
        title: "Remote-first, always",
        desc: "Work from anywhere. Async-friendly workflows and flexible hours, built for a distributed, global team.",
    },
    {
        icon: VALUE_ICONS.growth,
        number: "03",
        title: "Own your growth",
        desc: "A yearly learning budget, mentorship from senior engineers, and room to move across AI, web, mobile, and cloud.",
    },
    {
        icon: VALUE_ICONS.impact,
        number: "04",
        title: "Small team, big impact",
        desc: "No layers of bureaucracy. Your decisions ship fast and shape the product directly.",
    },
];

export default function Section2() {
    return (
        <section id="why-join-us" className="sec-2-careers pt-100 pb-120 bg-neutral-50">
            <div className="container">
                <div className="row g-4 align-items-end mb-60">
                    <div className="col-lg-7">
                        <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">why aice xpert</span>
                                <span className="text-2">why aice xpert</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                        <h3 className="mb-0 reveal-text">
                            <RevealText>A team built on curiosity, craft, and real ownership</RevealText>
                        </h3>
                    </div>
                </div>

                <div className="row g-4">
                    {VALUES.map((value, i) => (
                        <div key={value.number} className="col-lg-3 col-md-6">
                            <div
                                className="p-4 p-xl-5 h-100 border-100 rounded-2 bg-neutral-0 hover-up at_fade_anim"
                                data-delay={`${0.1 + i * 0.1}`}
                            >
                                <div className="d-flex align-items-center justify-content-between mb-40">
                                    <span className="neutral-900">{value.icon}</span>
                                    <span className="fz-font-md neutral-300 fw-600">[{value.number}]</span>
                                </div>
                                <h6 className="fw-600 mb-2">{value.title}</h6>
                                <p className="fz-font-md neutral-500 mb-0">{value.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
