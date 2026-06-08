import { Link } from "react-router-dom";

// Careers Section 6 - Big word CTA + Application form

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const OPEN_ROLES = [
    "Senior Machine Learning Engineer",
    "Full-Stack Web Developer",
    "Mobile App Developer",
    "AI Solutions Consultant",
    "Cloud / DevOps Engineer",
    "Product UI/UX Designer",
    "Other / General Application",
];

export default function Section6() {
    return (
        <section id="apply" className="sec-6-careers overflow-hidden">
            <div className="bg-neutral-950 changeless pt-100 pb-90">
                <div className="container">
                    <div className="text-center at_fade_anim" data-delay="0.1">
                        <h2 className="footer-7__word fw-900 mb-0 text-scale-anim" aria-hidden="true">
                            LET&apos;S BUILD TOGETHER
                        </h2>
                    </div>
                </div>
            </div>

            <div className="container pt-100">
                <div className="row g-4 align-items-end mb-50">
                    <div className="col-lg-6">
                        <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">apply now</span>
                                <span className="text-2">apply now</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                        <h3 className="mb-0">Tell us about yourself</h3>
                    </div>
                    <div className="col-lg-6 text-lg-end">
                        <p className="fz-font-lg neutral-500 mb-0">
                            Prefer email? Write to us directly at{" "}
                            <a href="mailto:info@aicexpert.com">info@aicexpert.com</a>
                        </p>
                    </div>
                </div>

                <div className="row">
                    <div className="col-xxl-9 mx-auto">
                        <form
                            className="sec-4-about-form"
                            action="#"
                            method="post"
                            onSubmit={(e) => e.preventDefault()}
                        >
                            <div className="row g-4">
                                <div className="col-md-6">
                                    <div className="sec-4-about-form__field">
                                        <input
                                            type="text"
                                            className="sec-4-about-form__input"
                                            name="name"
                                            placeholder="Your name *"
                                            required
                                            aria-label="Your name"
                                        />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="sec-4-about-form__field">
                                        <input
                                            type="email"
                                            className="sec-4-about-form__input"
                                            name="email"
                                            placeholder="Your email *"
                                            required
                                            aria-label="Your email"
                                        />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="sec-4-about-form__field">
                                        <select
                                            className="sec-4-about-form__input"
                                            name="position"
                                            required
                                            defaultValue=""
                                            aria-label="Position you're applying for"
                                        >
                                            <option value="" disabled>
                                                Position you&apos;re applying for *
                                            </option>
                                            {OPEN_ROLES.map((role) => (
                                                <option key={role} value={role}>
                                                    {role}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="sec-4-about-form__field">
                                        <input
                                            type="url"
                                            className="sec-4-about-form__input"
                                            name="portfolio"
                                            placeholder="Portfolio, LinkedIn, or GitHub URL"
                                            aria-label="Portfolio, LinkedIn, or GitHub URL"
                                        />
                                    </div>
                                </div>
                                <div className="col-12">
                                    <div className="sec-4-about-form__field">
                                        <textarea
                                            className="sec-4-about-form__input sec-4-about-form__textarea"
                                            name="message"
                                            placeholder="Tell us why you're a great fit *"
                                            rows={5}
                                            required
                                            aria-label="Cover message"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="sec-4-about-form__actions">
                                <button type="submit" className="sec-4-about-form__btn at-btn">
                                    <span>
                                        <span className="text-1 text-capitalize">Send Application</span>
                                        <span className="text-2 text-capitalize">Send Application</span>
                                    </span>
                                    <i>
                                        {ARROW_SVG}
                                        {ARROW_SVG}
                                    </i>
                                </button>
                            </div>
                            <p className="sec-4-about-form__disclaimer">
                                By submitting, you agree to our{" "}
                                <Link to="/terms-of-use" className="sec-4-about-form__link">
                                    Terms
                                </Link>{" "}
                                and{" "}
                                <Link to="/privacy-policy" className="sec-4-about-form__link">
                                    Privacy Policy
                                </Link>
                                .
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
