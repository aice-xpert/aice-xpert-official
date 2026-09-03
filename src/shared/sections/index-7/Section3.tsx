import SwiperDynamic from "@/shared/components/SwiperDynamic";

// Home 7 Section 3 - About Me Slider

const SLIDES = [
    { src: "/assets/imgs/pages/home-7/slide-team-office.jpg", alt: "Development team working together in a modern office" },
    { src: "/assets/imgs/pages/home-7/slide-pair-coding.jpg", alt: "Two developers pair programming at their desks" },
    { src: "/assets/imgs/pages/home-7/slide-team-collab.jpg", alt: "Cross-functional team collaborating around a table" },
    { src: "/assets/imgs/pages/home-7/slide-team-planning.jpg", alt: "Team reviewing a project plan on a laptop" },
    { src: "/assets/imgs/pages/home-7/slide-code-closeup.jpg", alt: "Close-up of colorful source code on a screen" },
];

export default function Section3() {
    return (
        <div className="home-2-section-8 py-4" style={{display: 'none'}}>
            <SwiperDynamic
                className="swiper about-me-slider-active at-item-anime-area"
                slidesPerView={2}
                spaceBetween={30}
                loop={true}
                breakpoints={{
                    0: { slidesPerView: 1 },
                    576: { slidesPerView: 1 },
                    768: { slidesPerView: 1 },
                    992: { slidesPerView: 2 },
                }}
            >
                {SLIDES.map((slide, index) => (
                    <div key={index} className="about-me-slider-thumb at-item-anime marque">
                        <img
                            src={slide.src}
                            alt={slide.alt}
                            width={900}
                            height={700}
                            className="w-100 rounded-4" loading="lazy" />
                    </div>
                ))}
            </SwiperDynamic>
        </div>
    );
}
