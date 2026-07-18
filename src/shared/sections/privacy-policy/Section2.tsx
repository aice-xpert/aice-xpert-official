import { Link } from "react-router-dom";
import { useEffect, useRef, useState, type ReactNode } from "react";

// Privacy Policy Section 2 - Sticky table of contents + numbered policy sections

type PolicySection = {
    id: string;
    number: string;
    title: string;
    body: ReactNode;
};

const SECTIONS: PolicySection[] = [
    {
        id: "information-we-collect",
        number: "01",
        title: "Information We Collect",
        body: (
            <>
                <h6 className="fw-600 mt-4 mb-2">1.1 Information You Provide Directly</h6>
                <p className="neutral-600">
                    When you fill out our contact form or otherwise reach out to us, we collect:
                </p>
                <ul className="legal-list">
                    <li>Your name</li>
                    <li>Your email address</li>
                    <li>Any other information you choose to include in your message (e.g., company name, project details)</li>
                </ul>

                <h6 className="fw-600 mt-4 mb-2">1.2 Information Collected Automatically</h6>
                <p className="neutral-600">
                    When you visit our Site, we and our third-party service providers may automatically collect
                    certain information through cookies, web beacons, and similar tracking technologies, including:
                </p>
                <ul className="legal-list">
                    <li>IP address and approximate location</li>
                    <li>Browser type and version</li>
                    <li>Device type and operating system</li>
                    <li>Pages visited, time spent on pages, and referring/exit pages</li>
                    <li>Date and time of visits</li>
                </ul>

                <h6 className="fw-600 mt-4 mb-2">1.3 Cookies and Similar Technologies</h6>
                <p className="neutral-600 mb-2">We use cookies for:</p>
                <ul className="legal-list">
                    <li>
                        <strong>Analytics</strong> (e.g., Google Analytics) — to understand how visitors use our Site and improve its performance.
                    </li>
                    <li>
                        <strong>Marketing</strong> (e.g., advertising/retargeting pixels such as Meta/Facebook Pixel, LinkedIn Insight Tag, or Google Ads) — to measure ad performance and show relevant ads to visitors on other platforms.
                    </li>
                </ul>
                <p className="neutral-600 mb-0">
                    You can control or disable cookies through your browser settings. Disabling cookies may affect
                    the functionality of our Site. Where required by applicable law, we will request your consent
                    before placing non-essential cookies.
                </p>
            </>
        ),
    },
    {
        id: "how-we-use-information",
        number: "02",
        title: "How We Use Your Information",
        body: (
            <>
                <p className="neutral-600 mb-2">We use the information we collect to:</p>
                <ul className="legal-list">
                    <li>Respond to inquiries submitted through our contact form</li>
                    <li>Provide, maintain, and improve our Services</li>
                    <li>Communicate with you about your inquiry, project, or our Services</li>
                    <li>Send marketing or promotional communications, where you have consented (you may opt out at any time)</li>
                    <li>Analyze Site usage and improve user experience</li>
                    <li>Measure and improve the effectiveness of our marketing and advertising</li>
                    <li>Comply with legal obligations and protect our legal rights</li>
                </ul>
                <p className="neutral-600 mb-0 fw-600">We do not sell your personal information to third parties.</p>
            </>
        ),
    },
    {
        id: "legal-basis",
        number: "03",
        title: "Legal Basis / Consent",
        body: (
            <>
                <p className="neutral-600 mb-2">
                    Where applicable law requires it, we process your personal information on the basis of:
                </p>
                <ul className="legal-list">
                    <li>
                        <strong>Consent</strong> — for example, when you submit the contact form or opt in to marketing communications
                    </li>
                    <li>
                        <strong>Legitimate interest</strong> — for example, improving our Site and Services through analytics
                    </li>
                    <li>
                        <strong>Legal obligation</strong> — where we must retain or disclose information to comply with the law
                    </li>
                </ul>
            </>
        ),
    },
    {
        id: "sharing-of-information",
        number: "04",
        title: "Sharing of Information",
        body: (
            <>
                <p className="neutral-600 mb-2">We may share your information with:</p>
                <ul className="legal-list">
                    <li>
                        <strong>Service providers</strong> who help us operate our Site and business (e.g., hosting
                        providers, email service providers, analytics and advertising platforms such as Google
                        Analytics, Google Ads, or Meta), under confidentiality obligations
                    </li>
                    <li>
                        <strong>Legal authorities</strong>, if required to comply with a legal obligation, court order, or governmental request
                    </li>
                    <li>
                        <strong>Business transfers</strong>, in connection with a merger, acquisition, or sale of company assets, subject to standard confidentiality arrangements
                    </li>
                </ul>
                <p className="neutral-600 mb-0">
                    We do not share your personal information with third parties for their own independent
                    marketing purposes without your consent.
                </p>
            </>
        ),
    },
    {
        id: "international-transfers",
        number: "05",
        title: "International Data Transfers",
        body: (
            <p className="neutral-600 mb-0">
                As AICE XPERT works with clients and uses service providers globally, your information may be
                transferred to, stored, and processed in countries other than Pakistan, including countries that
                may have different data protection laws. Where we transfer information internationally, we take
                reasonable steps to ensure it is handled securely and in accordance with this Privacy Policy.
            </p>
        ),
    },
    {
        id: "data-retention",
        number: "06",
        title: "Data Retention",
        body: (
            <p className="neutral-600 mb-0">
                We retain personal information collected via the contact form only for as long as necessary to
                respond to your inquiry, maintain business records, or comply with legal obligations, after which
                it is securely deleted or anonymized.
            </p>
        ),
    },
    {
        id: "data-security",
        number: "07",
        title: "Data Security",
        body: (
            <p className="neutral-600 mb-0">
                We implement reasonable technical and organizational measures to protect your personal information
                against unauthorized access, alteration, disclosure, or destruction. However, no method of
                transmission over the internet or electronic storage is 100% secure, and we cannot guarantee
                absolute security.
            </p>
        ),
    },
    {
        id: "your-rights",
        number: "08",
        title: "Your Rights",
        body: (
            <>
                <p className="neutral-600 mb-2">Depending on your location, you may have the right to:</p>
                <ul className="legal-list">
                    <li>Access the personal information we hold about you</li>
                    <li>Request correction or deletion of your personal information</li>
                    <li>Withdraw consent to marketing communications at any time</li>
                    <li>Object to or restrict certain processing of your information</li>
                </ul>
                <p className="neutral-600 mb-0">
                    To exercise any of these rights, contact us at{" "}
                    <a href="mailto:info@aicexpert.com">info@aicexpert.com</a>.
                </p>
            </>
        ),
    },
    {
        id: "childrens-privacy",
        number: "09",
        title: "Children's Privacy",
        body: (
            <p className="neutral-600 mb-0">
                Our Site and Services are not directed at individuals under the age of 18. We do not knowingly
                collect personal information from children. If you believe a child has provided us with personal
                information, please contact us so we can delete it.
            </p>
        ),
    },
    {
        id: "third-party-links",
        number: "10",
        title: "Third-Party Links",
        body: (
            <p className="neutral-600 mb-0">
                Our Site may contain links to third-party websites. We are not responsible for the privacy
                practices or content of those websites. We encourage you to review the privacy policies of any
                third-party sites you visit.
            </p>
        ),
    },
    {
        id: "policy-changes",
        number: "11",
        title: "Changes to This Privacy Policy",
        body: (
            <p className="neutral-600 mb-0">
                We may update this Privacy Policy from time to time. Any changes will be posted on this page with
                a revised &ldquo;Last Updated&rdquo; date. We encourage you to review this page periodically.
            </p>
        ),
    },
    {
        id: "contact-us",
        number: "12",
        title: "Contact Us",
        body: (
            <>
                <p className="neutral-600 mb-4">
                    If you have questions or concerns about this Privacy Policy or our data practices, please
                    contact us:
                </p>
                <div className="legal-contact-card border-100 rounded-2 bg-neutral-50 p-4">
                    <h6 className="fw-600 mb-3">AICE XPERT (Private) Limited</h6>
                    <p className="mb-1 neutral-600">
                        Email: <a href="mailto:info@aicexpert.com">info@aicexpert.com</a>
                    </p>
                    <p className="mb-1 neutral-600">
                        Address: Moon Market, 13 C1, Civic Center Commercial Area Faisal Town, Lahore.
                    </p>
                    <p className="mb-0 neutral-600">
                        Website: <a href="https://aicexpert.com">aicexpert.com</a>
                    </p>
                </div>
            </>
        ),
    },
];

export default function Section2() {
    const [activeId, setActiveId] = useState(SECTIONS[0].id);
    const [progress, setProgress] = useState(0);
    const contentRef = useRef<HTMLDivElement | null>(null);

    // Scrollspy — highlight the section currently crossing the reading band.
    useEffect(() => {
        const targets = SECTIONS.map((s) => document.getElementById(s.id)).filter(
            (el): el is HTMLElement => el !== null,
        );
        if (targets.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActiveId(entry.target.id);
                });
            },
            { rootMargin: "-15% 0px -70% 0px", threshold: 0 },
        );

        targets.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    // Reading progress — how far through the policy body the reader has scrolled.
    useEffect(() => {
        const onScroll = () => {
            const el = contentRef.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const total = rect.height - window.innerHeight;
            const scrolled = -rect.top;
            const pct = total > 0 ? Math.min(100, Math.max(0, (scrolled / total) * 100)) : 0;
            setProgress(pct);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    const activeIndex = SECTIONS.findIndex((s) => s.id === activeId);

    return (
        <section className="sec-2-privacy-policy pt-40 pb-120">
            <div className="container">
                <div className="row g-5">
                    <div className="col-lg-4">
                        <nav className="legal-toc border-100 rounded-2 bg-neutral-0 p-4 sticky-top" aria-label="Privacy policy sections">
                            <div className="legal-progress mb-3" aria-hidden="true">
                                <span className="legal-progress__fill" style={{ width: `${progress}%` }} />
                            </div>
                            <div className="d-flex align-items-center justify-content-between mb-3">
                                <p className="fz-font-label text-uppercase neutral-500 mb-0">On this page</p>
                                <p className="fz-font-label neutral-300 mb-0">
                                    {Math.max(activeIndex, 0) + 1}/{SECTIONS.length}
                                </p>
                            </div>
                            <ul className="list-unstyled mb-0">
                                {SECTIONS.map((section) => (
                                    <li key={section.id} className="legal-toc__item">
                                        <Link
                                            to={`#${section.id}`}
                                            className={section.id === activeId ? "is-active" : ""}
                                            aria-current={section.id === activeId ? "true" : undefined}
                                        >
                                            <span className="legal-toc__number">{section.number}</span>
                                            <span>{section.title}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>

                    <div className="col-lg-8" ref={contentRef}>
                        {SECTIONS.map((section, i) => (
                            <div
                                key={section.id}
                                id={section.id}
                                className={`legal-block at_fade_anim ${i !== SECTIONS.length - 1 ? "border-bottom-100 pb-50 mb-50" : ""}`}
                                data-delay="0.05"
                                data-fade-offset="24"
                            >
                                <div className="d-flex align-items-baseline gap-3">
                                    <span
                                        className={`legal-block__number fw-600 ${section.id === activeId ? "is-active" : "neutral-300"}`}
                                    >
                                        [{section.number}]
                                    </span>
                                    <h4 className="fw-600 mb-0">{section.title}</h4>
                                </div>
                                <div className="legal-block__body mt-3">{section.body}</div>
                            </div>
                        ))}

                        <p className="fz-font-label neutral-500 mt-4 mb-0">
                            Questions about this policy? Reach out any time via our{" "}
                            <Link to="/contact-2">contact page</Link>.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
