import { Link } from "react-router-dom";
import { useEffect, useRef, useState, type ReactNode } from "react";

// Terms of Use Section 2 - Sticky table of contents + numbered terms sections

type TermsSection = {
    id: string;
    number: string;
    title: string;
    body: ReactNode;
};

const SECTIONS: TermsSection[] = [
    {
        id: "use-of-the-site",
        number: "01",
        title: "Use of the Site",
        body: (
            <>
                <p className="neutral-600 mb-2">
                    You may use the Site only for lawful purposes and in accordance with these Terms. You agree
                    not to:
                </p>
                <ul className="legal-list">
                    <li>Use the Site in any way that violates applicable local, national, or international law</li>
                    <li>Attempt to gain unauthorized access to the Site, our servers, or any connected systems</li>
                    <li>Introduce viruses, malware, or other harmful code</li>
                    <li>Scrape, data-mine, or use automated systems to extract content from the Site without our written permission</li>
                    <li>Interfere with or disrupt the operation of the Site</li>
                </ul>
            </>
        ),
    },
    {
        id: "intellectual-property",
        number: "02",
        title: "Intellectual Property",
        body: (
            <p className="neutral-600 mb-0">
                All content on the Site — including but not limited to text, graphics, logos, the &ldquo;AICE
                XPERT&rdquo; name and branding, software, designs, and other materials — is the property of AICE
                XPERT or its licensors and is protected by applicable intellectual property laws. You may not copy,
                reproduce, distribute, modify, or create derivative works from any part of the Site without our
                prior written consent.
            </p>
        ),
    },
    {
        id: "services-described",
        number: "03",
        title: "Services Described on the Site",
        body: (
            <p className="neutral-600 mb-0">
                Information about our software development and AI solution services provided on the Site is for
                general informational purposes only. It does not constitute a binding offer or contract. Any
                engagement for our Services will be governed by a separate written agreement (such as a service
                agreement, statement of work, or contract) entered into between AICE XPERT and the client.
            </p>
        ),
    },
    {
        id: "contact-form-communications",
        number: "04",
        title: "Contact Form and Communications",
        body: (
            <p className="neutral-600 mb-0">
                By submitting your information through our contact form, you consent to being contacted by AICE
                XPERT regarding your inquiry. Please see our <Link to="/privacy-policy">Privacy Policy</Link> for
                details on how we handle your information.
            </p>
        ),
    },
    {
        id: "no-warranties",
        number: "05",
        title: "No Warranties",
        body: (
            <p className="neutral-600 mb-0">
                The Site and its content are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
                basis, without warranties of any kind, whether express or implied, including but not limited to
                warranties of merchantability, fitness for a particular purpose, non-infringement, or that the Site
                will be uninterrupted, error-free, or secure.
            </p>
        ),
    },
    {
        id: "limitation-of-liability",
        number: "06",
        title: "Limitation of Liability",
        body: (
            <p className="neutral-600 mb-0">
                To the fullest extent permitted by applicable law, AICE XPERT and its directors, employees, and
                agents shall not be liable for any indirect, incidental, special, consequential, or punitive
                damages, or any loss of profits, data, goodwill, or other intangible losses, arising out of or
                related to your use of, or inability to use, the Site.
            </p>
        ),
    },
    {
        id: "third-party-links",
        number: "07",
        title: "Third-Party Links",
        body: (
            <p className="neutral-600 mb-0">
                The Site may contain links to third-party websites or services that are not owned or controlled by
                AICE XPERT. We are not responsible for the content, privacy policies, or practices of any
                third-party websites.
            </p>
        ),
    },
    {
        id: "indemnification",
        number: "08",
        title: "Indemnification",
        body: (
            <p className="neutral-600 mb-0">
                You agree to indemnify and hold harmless AICE XPERT, its officers, directors, employees, and agents
                from any claims, damages, losses, liabilities, and expenses (including legal fees) arising out of
                your use of the Site or violation of these Terms.
            </p>
        ),
    },
    {
        id: "governing-law",
        number: "09",
        title: "Governing Law and Jurisdiction",
        body: (
            <p className="neutral-600 mb-0">
                These Terms shall be governed by and construed in accordance with the laws of Pakistan, without
                regard to its conflict of law principles. Any disputes arising out of or relating to these Terms or
                your use of the Site shall be subject to the exclusive jurisdiction of the courts of Lahore,
                Pakistan.
            </p>
        ),
    },
    {
        id: "changes-to-terms",
        number: "10",
        title: "Changes to These Terms",
        body: (
            <p className="neutral-600 mb-0">
                We may revise these Terms at any time by updating this page. Continued use of the Site after
                changes are posted constitutes your acceptance of the revised Terms. We encourage you to review
                this page periodically.
            </p>
        ),
    },
    {
        id: "severability",
        number: "11",
        title: "Severability",
        body: (
            <p className="neutral-600 mb-0">
                If any provision of these Terms is found to be unenforceable or invalid, that provision will be
                limited or eliminated to the minimum extent necessary, and the remaining provisions will remain in
                full force and effect.
            </p>
        ),
    },
    {
        id: "contact-us",
        number: "12",
        title: "Contact Us",
        body: (
            <>
                <p className="neutral-600 mb-4">If you have any questions about these Terms, please contact us:</p>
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

    // Reading progress — how far through the terms body the reader has scrolled.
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
        <section className="sec-2-terms-of-use pt-40 pb-120">
            <div className="container">
                <div className="row g-5">
                    <div className="col-lg-4">
                        <nav className="legal-toc border-100 rounded-2 bg-neutral-0 p-4 sticky-top" aria-label="Terms of use sections">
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
                            Questions about these Terms? Reach out any time via our{" "}
                            <Link to="/contact-2">contact page</Link>.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
