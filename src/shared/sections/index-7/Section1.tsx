import { Link } from "react-router-dom";
{/* Home 7 Section 1 (Hero - Advancing Startup Innovation) */}

const TAG_ITEMS = [
    { href: "/services-details", label: "AI Applications", delay: "1.15" },
    { href: "/services/web-development", label: "Web Development", delay: "1.25" },
    { href: "/services/mobile-app-development", label: "Mobile App Development", delay: "1.35" },
    { href: "/services/machine-learning", label: "Machine Learning", delay: "1.45" },
    { href: "/services/cloud-services", label: "Cloud & Azure", delay: "1.55" },
];

const BRACKET_ITEMS = [
    { text: "[ BUILD ]", delay: "0.05" },
    { text: "[ AUTOMATE ]", delay: "0.12" },
    { text: "[ SCALE ]", delay: "0.19" },
    { text: "[ SECURE ]", delay: "0.26" },
];

const TAG_ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="9" height="10" viewBox="0 0 9 10" fill="none">
        <path d="M5.62494 9.99994L0.562517 10L0.5625 8.75003L4.49994 8.74996L4.5 2.39273L2.27828 4.86124L1.48278 3.97739L5.0625 0L8.64225 3.97739L7.84676 4.86124L5.625 2.3927L5.62494 9.99994Z" fill="currentColor" />
    </svg>
);

const CTA_ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 11 11" fill="none">
        <path d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z" fill="currentColor" />
    </svg>
);

export default function Section1() {
    return (
        <div className="sec-1-home-7 p-relative z-index-1 overflow-hidden">
            {/* Split background: vermilion (left) + maroon (right) */}
            <div className="sec-1-home-7__bg d-flex">
                <div className="sec-1-home-7__bg-left"></div>
                <div className="sec-1-home-7__bg-right"></div>
            </div>

            {/* Decorative 8-point asterisk, centered behind the hero copy */}
            <div className="sec-1-home-7__star d-none d-lg-flex">
                <img
                    className="at-scroll-rotate"
                    data-rotate-duration="18"
                    data-rotate-sensitivity="0.18"
                    data-rotate-boost="12"
                    src="/assets/imgs/pages/home-7/star-asterisk.svg"
                    alt="decorative star" loading="lazy" />
            </div>

            <div className="container-fluid p-relative">
                <div className="sec-1-home-7__content text-center mx-auto">
                    {/* [BUILD] [GROW] [SCALE] [BOOST] */}
                    <ul className="sec-1-home-7__brackets list-unstyled d-flex flex-wrap justify-content-center gap-4 mb-30">
                        {BRACKET_ITEMS.map((item, i) => (
                            <li
                                key={i}
                                className="sec-1-home-7__reveal sec-1-home-7__reveal--bracket"
                                style={{ animationDelay: `${item.delay}s` }}
                            >
                                {item.text}
                            </li>
                        ))}
                    </ul>

                    {/* Headline */}
                    <div className="sec-1-home-7__headline-wrap p-relative">
                        <h1
                            className="sec-1-home-7__headline text-white text-uppercase fw-700 mb-30 sec-1-home-7__reveal"
                            style={{ animationDelay: "0.4s" }}
                        >
                            Advancing Business Through AI Innovation
                        </h1>
                    </div>

                    {/* Description */}
                    <p
                        className="sec-1-home-7__desc text-white mb-40 mx-auto sec-1-home-7__reveal"
                        style={{ animationDelay: "0.75s" }}
                    >
                        We design, build, and ship AI applications, web platforms, mobile apps, and
                        machine learning systems — from the first architecture decision to production.
                    </p>

                    {/* Primary CTA + icon bubble */}
                    <div className="sec-1-home-7__cta d-flex align-items-center justify-content-center flex-wrap gap-2 mb-40">
                        <Link
                            to="/contact-2"
                            className="sec-1-home-7__cta-btn sec-1-home-7__reveal sec-1-home-7__reveal--sm"
                            style={{ animationDelay: "0.95s" }}
                        >
                            <span>Start Your Journey</span>
                        </Link>
                        <Link
                            to="/contact-2"
                            className="sec-1-home-7__cta-arrow sec-1-home-7__reveal sec-1-home-7__reveal--right"
                            aria-label="Start Your Journey"
                            style={{ animationDelay: "1.05s" }}
                        >
                            {CTA_ARROW_SVG}
                        </Link>
                    </div>

                    {/* What we do — concrete, not a fabricated stat */}
                    <div className="sec-1-home-7__proof d-flex align-items-center justify-content-center flex-wrap gap-3 mb-40">
                        <p
                            className="sec-1-home-7__proof-text text-white fw-700 mb-0 sec-1-home-7__reveal sec-1-home-7__reveal--sm"
                            style={{ animationDelay: "1.15s" }}
                        >
                            <Link to="/portfolio-1" className="text-white text-decoration-underline">
                                See our work
                            </Link>{" "}
                            or explore the services below.
                        </p>
                    </div>

                    {/* Service tag chips */}
                    <div className="sec-1-home-7__tags d-flex flex-wrap justify-content-center gap-2">
                        {TAG_ITEMS.map((tag, i) => (
                            <Link
                                key={i}
                                to={tag.href}
                                className="sec-1-home-7__tag sec-1-home-7__reveal sec-1-home-7__reveal--sm"
                                style={{ animationDelay: `${tag.delay}s` }}
                            >
                                <span>{tag.label}</span>
                                {TAG_ARROW_SVG}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
