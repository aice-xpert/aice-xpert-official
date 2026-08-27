import { Link } from "react-router-dom";
import SwiperDynamic from "@/shared/components/SwiperDynamic";

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const CHECK_SVG = (
    <svg width="10" height="10" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

function DetailList({ items }: { items: string[] }) {
    return (
        <ul className="portfolio-detail-list list-unstyled">
            {items.map((item, i) => (
                <li key={i} className="portfolio-detail-list__item">
                    <span className="portfolio-detail-list__icon">{CHECK_SVG}</span>
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    );
}

export type PortfolioImage = { src: string; alt: string };

export type PortfolioDetailData = {
    title: string;
    subtitle: string;
    liveDemoHref?: string;
    client: string;
    releaseDate: string;
    role: string;
    duration: string;
    intro: string;
    sliderImages: PortfolioImage[];
    challengeParagraphs: string[];
    challengeBullets: string[];
    fullWidthImage: PortfolioImage;
    solutionParagraph: string;
    keyFeatures: string[];
    solutionImages: [PortfolioImage, PortfolioImage];
    outcomeParagraph: string;
    testimonial?: { quote: string; name: string; role: string };
};

function InfoRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="d-flex justify-content-between border-bottom-100 py-4">
            <p className="fz-font-md neutral-900 mb-0">{label}</p>
            <p className="fz-font-lg fw-600 mb-0 neutral-900">{value}</p>
        </div>
    );
}

export default function PortfolioDetailLayout({ data }: { data: PortfolioDetailData }) {
    const {
        title,
        subtitle,
        liveDemoHref,
        client,
        releaseDate,
        role,
        duration,
        intro,
        sliderImages,
        challengeParagraphs,
        challengeBullets,
        fullWidthImage,
        solutionParagraph,
        keyFeatures,
        solutionImages,
        outcomeParagraph,
        testimonial,
    } = data;

    return (
        <section className="sec-1-portfolio-details-1 overflow-hidden pt-150 pb-100">
            <div className="container">
                <div className="row g-3 align-items-end">
                    <div className="col-md-9">
                        <h1 className="fz-ds-1 lh-1 fw-500 d-flex mb-0">{title}</h1>
                        <h5 className="fw-600 mb-0">{subtitle}</h5>
                    </div>
                    {liveDemoHref ? (
                        <div className="col-md-3 ms-auto text-md-end">
                            <a href={liveDemoHref} target="_blank" rel="noopener noreferrer" className="border-bottom-900 d-inline-block">
                                <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                                    <span className="text-uppercase">
                                        <span className="text-1">live demo</span>
                                        <span className="text-2">live demo</span>
                                    </span>
                                    <i>
                                        {ARROW_SVG}
                                        {ARROW_SVG}
                                    </i>
                                </span>
                            </a>
                        </div>
                    ) : null}
                    <div className="col-12">
                        <div className="border-bottom-100 pb-30" />
                    </div>
                </div>
                <div className="row mt-50">
                    <div className="col-lg-5">
                        <div className="sec-2-home-5__card sec-2-home-5__card--list d-flex align-items-center">
                            <ul className="sec-2-home-5__list list-unstyled mb-0">
                                <li className="sec-2-home-5__list-item">
                                    <h6 className="mb-0 fw-600">Introduction</h6>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <InfoRow label="Client" value={client} />
                        <InfoRow label="Release Date" value={releaseDate} />
                        <InfoRow label="Role" value={role} />
                        <InfoRow label="Duration" value={duration} />
                        <p className="fz-font-2xl fw-400 neutral-900 mt-40">{intro}</p>
                    </div>
                </div>
            </div>
            <SwiperDynamic
                className="swiper about-me-slider-active pt-60 mb-60 at-item-anime-area"
                slidesPerView={2}
                spaceBetween={24}
                loop
                breakpoints={{
                    576: { slidesPerView: 1, spaceBetween: 24 },
                    768: { slidesPerView: 1, spaceBetween: 24 },
                    992: { slidesPerView: 2, spaceBetween: 30 },
                }}
            >
                {sliderImages.map((slide, index) => (
                    <div key={index} className="about-me-slider-thumb at-item-anime marque">
                        <img
                            src={slide.src}
                            alt={slide.alt}
                            width={770}
                            height={560}
                            className="w-100 rounded-4" loading="lazy" />
                    </div>
                ))}
            </SwiperDynamic>
            <div className="container">
                <div className="row">
                    <div className="col-lg-5">
                        <div className="sec-2-home-5__card sec-2-home-5__card--list d-flex align-items-center">
                            <ul className="sec-2-home-5__list list-unstyled mb-0">
                                <li className="sec-2-home-5__list-item">
                                    <h6 className="mb-0 fw-600">Challenge &amp; Approach</h6>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        {challengeParagraphs.map((p, i) => (
                            <p key={i} className="fz-font-xl neutral-900 mt-40">
                                {p}
                            </p>
                        ))}
                        <DetailList items={challengeBullets} />
                    </div>
                </div>
            </div>
            <div className="container">
                <div className="row">
                    <div className="col-12 py-5">
                        <img
                            src={fullWidthImage.src}
                            alt={fullWidthImage.alt}
                            width={1200}
                            height={700}
                            className="w-100" loading="lazy" />
                    </div>
                    <div className="col-lg-5">
                        <div className="sec-2-home-5__card sec-2-home-5__card--list d-flex align-items-center">
                            <ul className="sec-2-home-5__list list-unstyled mb-0">
                                <li className="sec-2-home-5__list-item">
                                    <h6 className="mb-0 fw-600">The Solution</h6>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <p className="fz-font-xl neutral-900 mt-40">{solutionParagraph}</p>
                        <h6 className="py-3">Key Features</h6>
                        <DetailList items={keyFeatures} />
                    </div>
                </div>
            </div>
            <div className="container">
                <div className="row">
                    <div className="col-md-6 py-5">
                        <img
                            src={solutionImages[0].src}
                            alt={solutionImages[0].alt}
                            width={600}
                            height={400}
                            className="w-100" loading="lazy" />
                    </div>
                    <div className="col-md-6 py-5">
                        <img
                            src={solutionImages[1].src}
                            alt={solutionImages[1].alt}
                            width={600}
                            height={400}
                            className="w-100" loading="lazy" />
                    </div>
                    <div className="col-lg-5">
                        <div className="sec-2-home-5__card sec-2-home-5__card--list d-flex align-items-center">
                            <ul className="sec-2-home-5__list list-unstyled mb-0">
                                <li className="sec-2-home-5__list-item">
                                    <h6 className="mb-0 fw-600">Outcome</h6>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <p className="fz-font-xl fw-500 neutral-900 mt-40">{outcomeParagraph}</p>
                        {testimonial ? (
                            <>
                                <div className="py-3 border-bottom-100" />
                                <div className="testimonial-author d-flex align-items-start mb-0 gap-4 pt-60 w-75">
                                    <div className="testimonial-content">
                                        <p className="fz-3xl neutral-900 fw-400">&quot;{testimonial.quote}&quot;</p>
                                        <h6 className="testimonial-content-author-name fw-600 mb-0 fz-font-md">
                                            {testimonial.name}
                                        </h6>
                                        <p className="testimonial-content-author-position m-0 fz-font-label">
                                            {testimonial.role}
                                        </p>
                                    </div>
                                </div>
                            </>
                        ) : null}
                    </div>
                </div>
            </div>
        </section>
    );
}
