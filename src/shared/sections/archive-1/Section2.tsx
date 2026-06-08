import { useState, useMemo } from "react";
import ArticleCard1 from "@/shared/cards/ArticleCard1";
import Pagination from "@/shared/elements/Pagination";

// archive-1 section 2 – Latest News with category filter and pagination (8 per page)

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const ITEMS_PER_PAGE = 8;

type CategoryFilter = "" | "web" | "ai" | "mobile";

const BLOG_POSTS: Array<{
    category: CategoryFilter;
    classList: string;
    linkPost: string;
    linkAuthor: string;
    img: string;
    title: string;
    author: string;
    date: string;
}> = [
    // Featured series — SMOTE, imbalanced learning, and data augmentation. Kept first so
    // they always display ahead of the template's demo posts below.
    {
        category: "ai",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog/understanding-class-imbalance-machine-learning",
        linkAuthor: "/team",
        img: "https://images.pexels.com/photos/6077861/pexels-photo-6077861.jpeg?cs=srgb&dl=pexels-ekaterina-bolovtsova-6077861.jpg&fm=jpg&w=800",
        title: "Understanding Class Imbalance in Machine Learning",
        author: "AICE XPERT Team",
        date: "August 6, 2026",
    },
    {
        category: "ai",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog/what-is-smote-and-why-it-matters",
        linkAuthor: "/team",
        img: "https://images.pexels.com/photos/17483874/pexels-photo-17483874.png?cs=srgb&dl=pexels-googledeepmind-17483874.jpg&fm=jpg&w=800",
        title: "What Is SMOTE and Why Does It Matter?",
        author: "AICE XPERT Team",
        date: "August 6, 2026",
    },
    {
        category: "ai",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog/borderline-smote-vs-smote",
        linkAuthor: "/team",
        img: "https://images.pexels.com/photos/17484975/pexels-photo-17484975.png?cs=srgb&dl=pexels-googledeepmind-17484975.jpg&fm=jpg&w=800",
        title: "Borderline-SMOTE vs SMOTE: What's the Difference?",
        author: "AICE XPERT Team",
        date: "August 6, 2026",
    },
    {
        category: "ai",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog/adasyn-vs-smote",
        linkAuthor: "/team",
        img: "https://images.pexels.com/photos/17484970/pexels-photo-17484970.png?cs=srgb&dl=pexels-googledeepmind-17484970.jpg&fm=jpg&w=800",
        title: "ADASYN vs SMOTE: Adaptive Synthetic Sampling Explained",
        author: "AICE XPERT Team",
        date: "August 6, 2026",
    },
    {
        category: "ai",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog/hybrid-sampling-techniques",
        linkAuthor: "/team",
        img: "https://images.pexels.com/photos/7109291/pexels-photo-7109291.jpeg?cs=srgb&dl=pexels-tiger-lily-7109291.jpg&fm=jpg&w=800",
        title: "Hybrid Sampling Techniques for Imbalanced Data",
        author: "AICE XPERT Team",
        date: "August 6, 2026",
    },
    {
        category: "ai",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog/data-augmentation-for-machine-learning",
        linkAuthor: "/team",
        img: "https://images.pexels.com/photos/17485706/pexels-photo-17485706.png?cs=srgb&dl=pexels-googledeepmind-17485706.jpg&fm=jpg&w=800",
        title: "Data Augmentation for Machine Learning: A Practical Guide",
        author: "AICE XPERT Team",
        date: "August 6, 2026",
    },
    {
        category: "ai",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog/synthetic-data-generation-using-ai",
        linkAuthor: "/team",
        img: "https://images.pexels.com/photos/18069158/pexels-photo-18069158.png?cs=srgb&dl=pexels-googledeepmind-18069158.jpg&fm=jpg&w=800",
        title: "Synthetic Data Generation Using AI",
        author: "AICE XPERT Team",
        date: "August 6, 2026",
    },
    {
        category: "ai",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog/gans-for-data-augmentation",
        linkAuthor: "/team",
        img: "https://images.pexels.com/photos/18069856/pexels-photo-18069856.png?cs=srgb&dl=pexels-googledeepmind-18069856.jpg&fm=jpg&w=800",
        title: "GANs for Data Augmentation: How Generative Adversarial Networks Work",
        author: "AICE XPERT Team",
        date: "August 6, 2026",
    },
    {
        category: "web",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog/web-system-upgrades",
        linkAuthor: "/team",
        img: "https://images.pexels.com/photos/34804003/pexels-photo-34804003.jpeg?cs=srgb&dl=pexels-dkomov-34804003.jpg&fm=jpg&w=800",
        title: "Web System Upgrades: When and How to Modernize",
        author: "AICE XPERT Team",
        date: "August 6, 2026",
    },
    {
        category: "web",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog/cloud-migrations-guide",
        linkAuthor: "/team",
        img: "https://images.pexels.com/photos/4508751/pexels-photo-4508751.jpeg?cs=srgb&dl=pexels-brett-sayles-4508751.jpg&fm=jpg&w=800",
        title: "Cloud Migration: A Practical Guide",
        author: "AICE XPERT Team",
        date: "August 6, 2026",
    },
    {
        category: "web",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog-details",
        linkAuthor: "/team-details",
        img: "/assets/imgs/pages/img-23.webp",
        title: "Designing Digital Experiences That Connect Businesses and People",
        author: "Olivia",
        date: "July 3, 2026",
    },
    {
        category: "ai",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog-details",
        linkAuthor: "/team-details",
        img: "/assets/imgs/pages/img-24.webp",
        title: "From Concept to Launch: Building AI Products That Truly Matter",
        author: "Daniel",
        date: "July 8, 2026",
    },
    {
        category: "mobile",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog-details",
        linkAuthor: "/team-details",
        img: "/assets/imgs/pages/img-25.webp",
        title: "Creating impactful mobile interfaces through thoughtful design systems",
        author: "Emma",
        date: "July 12, 2026",
    },
    {
        category: "ai",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog-details",
        linkAuthor: "/team-details",
        img: "/assets/imgs/pages/img-192.webp",
        title: "Why strong data strategy is the foundation of modern AI systems",
        author: "Lucas",
        date: "July 17, 2026",
    },
    {
        category: "web",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog-details",
        linkAuthor: "/team-details",
        img: "/assets/imgs/pages/img-193.webp",
        title: "Designing with purpose: turning strategy into meaningful web experiences",
        author: "Olivia",
        date: "July 3, 2026",
    },
    {
        category: "web",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog-details",
        linkAuthor: "/team-details",
        img: "/assets/imgs/pages/img-194.webp",
        title: "The role of security in building trust in digital products",
        author: "Daniel",
        date: "July 8, 2026",
    },
    {
        category: "mobile",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog-details",
        linkAuthor: "/team-details",
        img: "/assets/imgs/pages/img-195.webp",
        title: "How thoughtful UX shapes long-term app retention",
        author: "Emma",
        date: "July 12, 2026",
    },
    {
        category: "mobile",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog-details",
        linkAuthor: "/team-details",
        img: "/assets/imgs/pages/img-196.webp",
        title: "Beyond aesthetics: designing mobile interfaces that drive real value",
        author: "Lucas",
        date: "July 17, 2026",
    },
    {
        category: "web",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog-details",
        linkAuthor: "/team-details",
        img: "/assets/imgs/pages/img-197.webp",
        title: "Building scalable web architecture for growing businesses",
        author: "Olivia",
        date: "July 3, 2026",
    },
    {
        category: "ai",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog-details",
        linkAuthor: "/team-details",
        img: "/assets/imgs/pages/img-198.webp",
        title: "The intersection of AI, technology, and business strategy",
        author: "Daniel",
        date: "July 8, 2026",
    },
    {
        category: "ai",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog-details",
        linkAuthor: "/team-details",
        img: "/assets/imgs/pages/img-199.webp",
        title: "Crafting AI-driven customer journeys that feel effortless and human",
        author: "Emma",
        date: "July 12, 2026",
    },
    {
        category: "mobile",
        classList: "col-lg-3 col-md-6 col-12",
        linkPost: "/blog-details",
        linkAuthor: "/team-details",
        img: "/assets/imgs/pages/img-200.webp",
        title: "From idea to experience: translating vision into mobile products",
        author: "Lucas",
        date: "July 17, 2026",
    },
];

export default function Section2() {
    const [activeFilter, setActiveFilter] = useState<CategoryFilter>("");
    const [currentPage, setCurrentPage] = useState(1);

    const filteredPosts = useMemo(() => {
        if (!activeFilter) return BLOG_POSTS;
        return BLOG_POSTS.filter((post) => post.category === activeFilter);
    }, [activeFilter]);

    const totalPages = Math.max(1, Math.ceil(filteredPosts.length / ITEMS_PER_PAGE));
    const pageToShow = Math.min(currentPage, totalPages);
    const paginatedPosts = useMemo(() => {
        const start = (pageToShow - 1) * ITEMS_PER_PAGE;
        return filteredPosts.slice(start, start + ITEMS_PER_PAGE);
    }, [filteredPosts, pageToShow]);

    const handleFilter = (filter: CategoryFilter) => {
        setActiveFilter(filter);
        setCurrentPage(1);
    };

    return (
        <section className="sec-2-archive-1 overflow-hidden pt-100 pb-100">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-2 mb-lg-0 mb-3">
                        <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">Latest News</span>
                                <span className="text-2">Latest News</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                    </div>
                    <div className="col-lg-8 ms-auto">
                        <div className="filter-portfolio d-flex flex-wrap align-items-center justify-content-lg-end gap-2">
                            <button
                                type="button"
                                className={`at-btn filter-btn btn-sm${activeFilter === "web" ? " active" : ""}`}
                                data-filter="web"
                                onClick={() => handleFilter(activeFilter === "web" ? "" : "web")}
                            >
                                Web Development
                            </button>
                            <button
                                type="button"
                                className={`at-btn filter-btn btn-sm${activeFilter === "ai" ? " active" : ""}`}
                                data-filter="ai"
                                onClick={() =>
                                    handleFilter(activeFilter === "ai" ? "" : "ai")
                                }
                            >
                                AI & Machine Learning
                            </button>
                            <button
                                type="button"
                                className={`at-btn filter-btn btn-sm${activeFilter === "mobile" ? " active" : ""}`}
                                data-filter="mobile"
                                onClick={() =>
                                    handleFilter(activeFilter === "mobile" ? "" : "mobile")
                                }
                            >
                                Mobile App Development
                            </button>
                        </div>
                    </div>
                    <div className="col-12 pb-50" />
                </div>
                <div className="row">
                    {paginatedPosts.map((post, i) => (
                        <ArticleCard1
                            key={`${post.category}-${post.img}-${i}`}
                            classList={post.classList}
                            category={post.category}
                            linkPost={post.linkPost}
                            linkAuthor={post.linkAuthor}
                            img={post.img}
                            title={post.title}
                            author={post.author}
                            date={post.date}
                        />
                    ))}
                    <div className="col-lg-12">
                        <Pagination
                            classList="d-flex justify-content-center"
                            currentPage={pageToShow}
                            totalPages={totalPages}
                            onPageChange={setCurrentPage}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
