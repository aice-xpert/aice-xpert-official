import RevealText from "@/shared/effects/RevealText";

// Careers Section 3 - Open Positions (role list, hover rows -> mailto application)

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const ARROW_DIAGONAL_SVG = (
    <svg width="20" height="20" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const ROLES = [
    {
        title: "Senior Machine Learning Engineer",
        dept: "AI & Machine Learning",
        location: "Remote",
        type: "Full-time",
    },
    {
        title: "Full-Stack Web Developer",
        dept: "Web Development · React / Node",
        location: "Remote",
        type: "Full-time",
    },
    {
        title: "Mobile App Developer",
        dept: "Mobile · iOS & Android",
        location: "Remote",
        type: "Full-time",
    },
    {
        title: "AI Solutions Consultant",
        dept: "IT Consulting",
        location: "Remote",
        type: "Full-time",
    },
    {
        title: "Cloud / DevOps Engineer",
        dept: "Platform & Infrastructure",
        location: "Remote",
        type: "Full-time",
    },
    {
        title: "Product UI/UX Designer",
        dept: "Design",
        location: "Remote",
        type: "Contract",
    },
];

function mailtoFor(role: string) {
    const subject = encodeURIComponent(`Application: ${role}`);
    const body = encodeURIComponent(
        `Hi Aice Xpert team,\n\nI'd like to apply for the ${role} position.\n\nName:\nLinkedIn / Portfolio:\nWhy I'm a fit:\n`,
    );
    return `mailto:hello@aicexpert.com?subject=${subject}&body=${body}`;
}

export default function Section3() {
    return (
        <section id="open-positions" className="sec-3-careers pt-120 pb-120">
            <div className="container">
                <div className="row g-4 align-items-end mb-60">
                    <div className="col-lg-7">
                        <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">open roles</span>
                                <span className="text-2">open roles</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                        <h3 className="mb-0 reveal-text">
                            <RevealText>Current openings</RevealText>
                        </h3>
                    </div>
                    <div className="col-lg-5 text-lg-end">
                        <p className="fz-font-lg neutral-500 mb-0">
                            Don&apos;t see a role that fits? <a href="mailto:hello@aicexpert.com?subject=General%20Application">Reach out anyway</a> —
                            we&apos;re always glad to meet good people.
                        </p>
                    </div>
                </div>

                <div className="careers-roles-list border-top-100">
                    {ROLES.map((role, i) => (
                        <a
                            key={role.title}
                            href={mailtoFor(role.title)}
                            className="careers-role-row d-flex flex-wrap align-items-center justify-content-between gap-3 border-bottom-100 py-4 text-decoration-none at_fade_anim"
                            data-delay={`${0.05 + i * 0.06}`}
                        >
                            <div className="d-flex align-items-center gap-3 gap-md-5">
                                <span className="fz-font-md neutral-300 fw-600">[{String(i + 1).padStart(2, "0")}]</span>
                                <div>
                                    <h6 className="fw-600 mb-1 neutral-900">{role.title}</h6>
                                    <span className="fz-font-md neutral-500">{role.dept}</span>
                                </div>
                            </div>
                            <div className="d-flex align-items-center gap-4">
                                <span className="fz-font-md neutral-500 text-uppercase d-none d-md-inline">
                                    {role.location} · {role.type}
                                </span>
                                <span className="careers-role-row__icon neutral-900">{ARROW_DIAGONAL_SVG}</span>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
