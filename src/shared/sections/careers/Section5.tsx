import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";

// Careers Section 5 - Hiring Process (journey timeline)

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const PROCESS_STEPS = [
    {
        step: "Step 01",
        title: "Apply",
        desc: "Send your resume and portfolio or GitHub — it only takes a few minutes.",
    },
    {
        step: "Step 02",
        title: "Intro call",
        desc: "A 30-minute conversation about your experience and what you're looking for.",
    },
    {
        step: "Step 03",
        title: "Technical interview",
        desc: "A practical, role-specific challenge with one of our engineers or leads.",
    },
    {
        step: "Step 04",
        title: "Final interview",
        desc: "Meet the founders to talk fit, culture, and expectations on both sides.",
    },
    {
        step: "Step 05",
        title: "Offer",
        desc: "We move fast — most candidates hear back within a week of the final interview.",
    },
];

export default function Section5() {
    return (
        <section className="sec-5-careers pt-120 pb-100">
            <div className="container">
                <div className="row g-5">
                    <div className="col-lg-3">
                        <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">how it works</span>
                                <span className="text-2">how it works</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                        <h3 className="mb-0">Hiring process</h3>
                        <h6 className="fz-font-lg reveal-text">
                            <RevealText>
                                A straightforward, five-step process designed to respect your time.
                            </RevealText>
                        </h6>
                    </div>
                    <div className="col-lg-8 ms-lg-auto block-journey">
                        <div className="journey-list-wrap">
                            <div className="journey-list-line" aria-hidden />
                            <ul className="journey-list" role="list">
                                {PROCESS_STEPS.map((item) => (
                                    <li key={item.step} className="journey-list__item border-bottom-100">
                                        <span className="journey-list__date neutral-900">{item.step}</span>
                                        <div className="journey-list__body">
                                            <h6 className="journey-list__title neutral-900">{item.title}</h6>
                                            <p className="journey-list__desc neutral-500">{item.desc}</p>
                                        </div>
                                        <Link to="#apply" className="journey-list__link neutral-900" aria-label="Jump to application form">
                                            {ARROW_SVG}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
