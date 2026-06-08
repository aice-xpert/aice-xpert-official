import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";

{/* Home 7 Section 10 (Insights for Founders — blog grid) */}

const EYEBROW_ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="13" viewBox="0 0 14 13" fill="none">
        <path d="M11.0037 3.41421L2.39712 12.0208L0.98291 10.6066L9.5895 2H2.00373V0H13.0037V11H11.0037V3.41421Z" fill="currentColor" />
    </svg>
);

const ALL_INSIGHTS_ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="13" viewBox="0 0 14 13" fill="none" aria-hidden="true">
        <path d="M11.0037 3.41421L2.39712 12.0208L0.98291 10.6066L9.5895 2H2.00373V0H13.0037V11H11.0037V3.41421Z" fill="currentColor" />
    </svg>
);

const INSIGHTS = [
    {
        href: "/blog/understanding-class-imbalance-machine-learning",
        img: "https://images.pexels.com/photos/6077861/pexels-photo-6077861.jpeg?cs=srgb&dl=pexels-ekaterina-bolovtsova-6077861.jpg&fm=jpg&w=800",
        title: "Understanding Class Imbalance in Machine Learning",
        author: "AICE XPERT Team",
        date: "August 6, 2026",
    },
    {
        href: "/blog/what-is-smote-and-why-it-matters",
        img: "https://images.pexels.com/photos/17483874/pexels-photo-17483874.png?cs=srgb&dl=pexels-googledeepmind-17483874.jpg&fm=jpg&w=800",
        title: "What Is SMOTE and Why Does It Matter?",
        author: "AICE XPERT Team",
        date: "August 6, 2026",
    },
    {
        href: "/blog/web-system-upgrades",
        img: "https://images.pexels.com/photos/34804003/pexels-photo-34804003.jpeg?cs=srgb&dl=pexels-dkomov-34804003.jpg&fm=jpg&w=800",
        title: "Web System Upgrades: When and How to Modernize",
        author: "AICE XPERT Team",
        date: "August 6, 2026",
    },
    {
        href: "/blog/cloud-migrations-guide",
        img: "https://images.pexels.com/photos/4508751/pexels-photo-4508751.jpeg?cs=srgb&dl=pexels-brett-sayles-4508751.jpg&fm=jpg&w=800",
        title: "Cloud Migration: A Practical Guide",
        author: "AICE XPERT Team",
        date: "August 6, 2026",
    },
];

export default function Section10() {
    return (
        <div className="sec-10-home-7 bg-neutral-0 pt-120 pb-120">
            <div className="container-2200 px-lg-5 px-3">
                <div className="row align-items-end mb-50">
                    <div className="col-xl-4 col-lg-4 col-12">
                        <Link to="/archive-1" className="sec-10-home-7__eyebrow d-inline-flex align-items-center gap-2 mb-4 text-uppercase">
                            <span className="text-scramble" data-scramble-text="Blog & Resources">Blog & Resources</span>
                            {EYEBROW_ARROW_SVG}
                        </Link>
                        <h2 className="sec-10-home-7__title mb-0 reveal-text">
                            <RevealText>Insights for <br className="d-none d-sm-inline" />Businesses</RevealText>
                        </h2>
                    </div>
                    <div className="col-xl-5 col-lg-6 col-12 mt-4 mt-xl-0">
                        <p className="sec-10-home-7__lead mb-0 reveal-text">
                            <RevealText>
                                Explore expert perspectives on AI, web and mobile development, and the engineering behind reliable, scalable technology solutions.
                            </RevealText>
                        </p>
                    </div>
                    <div className="col-xl-3 col-lg-12 mt-4 mt-lg-4 mt-xl-0 ms-xl-auto text-xl-end">
                        <Link to="/archive-1" className="sec-10-home-7__btn-all d-inline-flex align-items-center gap-2 at_fade_anim">
                            <span>All insights</span>
                            {ALL_INSIGHTS_ARROW_SVG}
                        </Link>
                    </div>
                </div>

                <div className="row g-3 sec-10-home-7__grid">
                    {INSIGHTS.map((insight, i) => (
                        <div key={i} className="col-lg-3 col-md-6 col-12">
                            <div className="blog-card mb-30" data-category="">
                                <div className="blog-card__thumb hover-effect-1">
                                    <Link to={insight.href} className="blog-card__img-link">
                                        <img
                                            src={insight.img}
                                            className="blog-card__img22"
                                            alt={insight.title}
                                            width={400}
                                            height={280} loading="lazy" />
                                    </Link>
                                </div>
                                <div className="blog-card__content">
                                    <h2 className="h6 blog-card__title">
                                        <Link to={insight.href} className="blog-card__title-link">{insight.title}</Link>
                                    </h2>
                                    <p className="blog-card__meta">
                                        <span className="blog-card__meta-text">By </span>
                                        <Link to="/team" className="blog-card__author">{insight.author}</Link>
                                        <span className="blog-card__meta-text"> – {insight.date}</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
