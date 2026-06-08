import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { TOOL_ICONS } from "@/shared/services/techIcons";

const CHEVRON_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="6" height="11" viewBox="0 0 6 11" fill="none" aria-hidden="true">
        <path d="M0.666992 0.666672L5.33366 5.33334L0.666992 10" stroke="#585959" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

export type ServiceCapability = { title: string; description: string };
export type ServiceToolGroup = { category: string; tools: string[] };

type Props = {
    title: string;
    excerpt: string;
    capabilities: ServiceCapability[];
    toolGroups: ServiceToolGroup[];
    relatedServices?: { title: string; href: string }[];
};

function ToolGroupReveal({ group, groupIndex }: { group: ServiceToolGroup; groupIndex: number }) {
    const ref = useRef<HTMLDivElement | null>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 },
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} className={groupIndex !== 0 ? "border-top-100 pt-30 mt-30" : ""}>
            <h6 className="fw-600 mb-3">{group.category}</h6>
            <div className={`tool-grid${visible ? " tool-grid--visible" : ""}`}>
                {group.tools.map((tool, i) => {
                    const icon = TOOL_ICONS[tool];
                    return (
                        <div key={tool} className="tool-pill" style={{ transitionDelay: `${i * 0.04}s` }}>
                            <span className="tool-pill__icon">
                                {icon?.kind === "img" ? (
                                    <img src={icon.src} alt="" width={18} height={18} loading="lazy" aria-hidden="true" />
                                ) : icon?.kind === "svg" ? (
                                    icon.node
                                ) : (
                                    <span className="tool-pill__fallback">{tool.charAt(0)}</span>
                                )}
                            </span>
                            <span className="tool-pill__label">{tool}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default function ServiceDetailLayout({ title, excerpt, capabilities, toolGroups, relatedServices }: Props) {
    return (
        <>
            <section className="sec-1-services-details overflow-hidden pt-150 pb-80">
                <div className="container">
                    <div className="row g-4 align-items-end">
                        <div className="col-lg-7 pt-lg-0 pt-100">
                            <div className="d-flex align-items-center gap-2 mb-2">
                                <Link to="/services-details" className="nav-menu__item neutral-900">
                                    Services
                                </Link>
                                <span className="nav-menu__item-separator">{CHEVRON_SVG}</span>
                                <span className="nav-menu__item neutral-500">{title}</span>
                            </div>
                            <h1 className="section-title d-flex fw-600 reveal-text mb-15">{title}</h1>
                            <p className="mb-0 fz-font-lg neutral-600">{excerpt}</p>
                        </div>
                        <div className="col-lg-4 ms-auto">
                            <Link to="/contact-2" className="at-btn common-black bg-transparent rounded-0 p-0">
                                <span className="text-uppercase">
                                    <span className="text-1">Start a project</span>
                                    <span className="text-2">Start a project</span>
                                </span>
                                <i>
                                    {ARROW_SVG}
                                    {ARROW_SVG}
                                </i>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="pb-100">
                <div className="container">
                    <p className="fz-font-label text-uppercase neutral-500 mb-3">What we deliver</p>
                    <div className="row g-3">
                        {capabilities.map((cap) => (
                            <div key={cap.title} className="col-lg-4 col-md-6">
                                <div className="border-100 rounded-2 bg-neutral-0 h-100 p-4">
                                    <h6 className="fw-600 mb-2">{cap.title}</h6>
                                    <p className="mb-0 fz-font-md neutral-600">{cap.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="pb-120">
                <div className="container">
                    <p className="fz-font-label text-uppercase neutral-500 mb-3">Tools &amp; technologies we use</p>
                    <div className="border-100 rounded-2 bg-neutral-50 p-4 p-lg-5">
                        {toolGroups.map((group, i) => (
                            <ToolGroupReveal key={group.category} group={group} groupIndex={i} />
                        ))}
                    </div>
                </div>
            </section>

            {relatedServices && relatedServices.length > 0 ? (
                <section className="pb-120">
                    <div className="container">
                        <p className="fz-font-label text-uppercase neutral-500 mb-3">Related services</p>
                        <div className="d-flex flex-wrap gap-2">
                            {relatedServices.map((s) => (
                                <Link key={s.href} to={s.href} className="at-btn common-black bg-transparent rounded-0 p-0 pe-4">
                                    <span className="text-uppercase">
                                        <span className="text-1">{s.title}</span>
                                        <span className="text-2">{s.title}</span>
                                    </span>
                                    <i>
                                        {ARROW_SVG}
                                        {ARROW_SVG}
                                    </i>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            ) : null}

            <section className="pb-120">
                <div className="container">
                    <div className="border-100 rounded-2 bg-neutral-950 changeless p-5 text-center">
                        <h4 className="fw-600 text-white mb-3">Have a project in mind?</h4>
                        <p className="fz-font-lg text-white opacity-75 mb-4">
                            Tell us what you're building — we'll tell you honestly whether it's a fit.
                        </p>
                        <Link to="/contact-2" className="at-btn bg-neutral-0 common-black rounded-pill px-4">
                            <span>
                                <span className="text-1">Get in touch</span>
                                <span className="text-2">Get in touch</span>
                            </span>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}

