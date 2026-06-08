import type { ReactNode } from "react";

// Services 1 Section 1 - Hero (big title + contact + banner)

type Props = {
    title?: ReactNode;
    email?: string;
    phone?: string;
    phoneHref?: string;
    bannerAlt?: string;
};

export default function Section1({
    title = (
        <>
            AICE XPERT<sup>®</sup>
        </>
    ),
    email = "info@aicexpert.com",
    phone = "+44 7769 108567",
    phoneHref = "+447769108567",
    bannerAlt = "The AICE XPERT team at work",
}: Props) {
    return (
        <section className="sec-1-services pt-150 border-bottom-100 overflow-hidden">
            <div className="container">
                <div className="row align-items-center mb-20">
                    <div className="col-lg-9">
                        <h2 className="section-title d-flex fw-600 fz-200 reveal-text mb-0">{title}</h2>
                    </div>
                    <div className="col-lg-3 ms-auto text-lg-end">
                        <h5>
                            <a href={`mailto:${email}`} className="text-decoration-none">
                                {email}
                            </a>
                        </h5>
                        <h6 className="fw-600">
                            <a href={`tel:${phoneHref}`} className="text-decoration-none">
                                {phone}
                            </a>
                        </h6>
                    </div>
                </div>
            </div>
            <div className="at-banner-thumb overflow-hidden scale-up-img">
                <img
                    className="img-cover scale-up"
                    data-speed=".4"
                    src="/assets/imgs/pages/img-153.webp"
                    alt={bannerAlt}
                    width={1920}
                    height={800} loading="lazy" />
            </div>
        </section>
    );
}
