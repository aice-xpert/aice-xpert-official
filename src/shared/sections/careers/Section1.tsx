import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";
import OdometerCounter from "@/shared/elements/OdometerCounter";

// Careers Section 1 - Hero (kicker + reveal title + banner photo + quick stats)

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const ARROW_CIRCLE_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" viewBox="0 0 16 15" fill="none">
        <path
            d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z"
            fill="currentColor"
        />
    </svg>
);

const STATS = [
    { count: 6, suffix: "", label: "Open Roles" },
    { count: 40, suffix: "+", label: "Team Members" },
    { count: 12, suffix: "+", label: "Countries" },
    { count: 2017, suffix: "", label: "Founded" },
];

export default function Section1() {
    return (
        <section className="sec-1-careers pt-150 overflow-hidden">
            <div className="container pb-70">
                <div className="row align-items-end g-4">
                    <div className="col-xxl-7 col-lg-8 h-100">
                        <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">we&apos;re hiring</span>
                                <span className="text-2">we&apos;re hiring</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                        <h1 className="section-title fw-600 fz-ds-1 lh-1 reveal-text">
                            <RevealText>Build the future of AI with us</RevealText>
                        </h1>
                        <p className="mb-0 fz-font-lg fw-600 neutral-900">
                            Join a remote-first team of engineers, designers, and strategists shipping production-grade
                            AI applications, web platforms, and machine learning systems for clients worldwide.
                        </p>
                    </div>
                    <div className="col-lg-4 ms-auto">
                        <div className="d-flex flex-wrap justify-content-lg-end align-items-center gap-4">
                            <div
                                className="at-btn-group at_fade_anim"
                                data-delay=".4"
                                data-fade-from="bottom"
                                data-ease="bounce"
                            >
                                <Link className="at-btn-circle" to="#open-positions">
                                    {ARROW_CIRCLE_SVG}
                                </Link>
                                <Link className="at-btn z-index-1" to="#open-positions">
                                    View open roles
                                </Link>
                                <Link className="at-btn-circle" to="#open-positions">
                                    {ARROW_CIRCLE_SVG}
                                </Link>
                            </div>
                            <Link
                                to="#why-join-us"
                                className="at-btn common-black border-bottom-900 text-uppercase bg-transparent rounded-0 p-0 pb-2"
                            >
                                <span className="text-uppercase">
                                    <span className="text-1">Our culture</span>
                                    <span className="text-2">Our culture</span>
                                </span>
                                <i>
                                    {ARROW_SVG}
                                    {ARROW_SVG}
                                </i>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            <div className="at-banner-thumb overflow-hidden scale-up-img">
                <img
                    className="img-cover scale-up"
                    data-speed=".4"
                    src="/assets/imgs/pages/img-153.webp"
                    alt="The Aice Xpert team collaborating"
                    width={1920}
                    height={700}
                    loading="lazy"
                />
            </div>
            <div className="container pt-70 pb-70">
                <div className="row g-4">
                    {STATS.map((stat, i) => (
                        <div
                            key={stat.label}
                            className="col-6 col-lg-3 at_fade_anim"
                            data-delay={`${0.1 + i * 0.1}`}
                        >
                            <h3 className="fw-600 mb-0">
                                <OdometerCounter count={stat.count} suffix={stat.suffix} />
                            </h3>
                            <p className="fz-font-md neutral-500 mb-0 text-uppercase">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
