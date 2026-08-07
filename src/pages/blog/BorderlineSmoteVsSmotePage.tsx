import { Link } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import BlogPostLayout from "@/shared/blog/BlogPostLayout";

export default function BorderlineSmoteVsSmotePage() {
    return (
        <>
            <PageMeta
                title="Borderline-SMOTE vs SMOTE: What's the Difference? - AICE XPERT"
                description="Compare Borderline-SMOTE and classic SMOTE — how each selects points to oversample, and why focusing on the decision boundary can improve results."
            />
            <BlogPostLayout
                category="SMOTE & Imbalanced Learning"
                title="Borderline-SMOTE vs SMOTE: What's the Difference?"
                excerpt="Classic SMOTE treats every minority example as equally worth oversampling. Borderline-SMOTE disagrees — and focuses almost entirely on the examples that are hardest to classify."
                heroImage="https://images.pexels.com/photos/17484975/pexels-photo-17484975.png?cs=srgb&dl=pexels-googledeepmind-17484975.jpg&fm=jpg&w=1600"
                heroImageAlt="Abstract 3D rendering representing the complexity of a decision boundary between overlapping classes"
                heroImageCredit="Illustration by Khyati Trehan / Google DeepMind, via Pexels"
                date="August 6, 2026"
                readTime="7 min read"
                tags={["SMOTE", "Borderline-SMOTE", "Imbalanced Data"]}
                prevPost={{ title: "What Is SMOTE and Why Does It Matter?", href: "/blog/what-is-smote-and-why-it-matters" }}
                nextPost={{ title: "ADASYN vs SMOTE", href: "/blog/adasyn-vs-smote" }}
            >
                <h2 className="fw-600 mt-5 mb-3">A Quick Recap of SMOTE's Blind Spot</h2>
                <p className="fz-font-lg neutral-900 mb-4">
                    As we covered in{" "}
                    <Link to="/blog/what-is-smote-and-why-it-matters">what is SMOTE and why does it matter</Link>,
                    classic SMOTE picks a minority-class point at random, finds its nearest minority neighbors,
                    and interpolates a new synthetic point between them. It does this uniformly, across the
                    entire minority class — a minority point buried safely in the middle of its own class gets
                    oversampled exactly as aggressively as one sitting right on the edge of majority-class
                    territory.
                </p>
                <p className="fz-font-lg neutral-900 mb-4">
                    That's a problem, because not all minority points are equally useful to oversample. The
                    points a classifier actually struggles with are the ones near the decision boundary — where
                    minority and majority examples overlap. Points deep inside "safe" minority territory are
                    already easy to classify correctly; generating more synthetic examples there does little to
                    improve the model.
                </p>

                <h2 className="fw-600 mt-5 mb-3">How Borderline-SMOTE Fixes This</h2>
                <p className="fz-font-lg neutral-900 mb-4">
                    Borderline-SMOTE, introduced by Han, Wang, and Mao in 2005, adds a classification step before
                    any oversampling happens. For every minority-class point, it looks at its <em>k</em> nearest
                    neighbors across the <strong>entire dataset</strong> (not just the minority class) and sorts
                    each point into one of three categories:
                </p>
                <div className="row g-3 mb-4">
                    <div className="col-md-4">
                        <div className="border-100 rounded-2 bg-neutral-0 p-4 h-100">
                            <h6 className="fw-600 mb-2">Safe</h6>
                            <p className="fz-font-md neutral-600 mb-0">
                                Most or all neighbors belong to the minority class. This point is not near the
                                boundary — it's left alone.
                            </p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="border-100 rounded-2 bg-neutral-0 p-4 h-100">
                            <h6 className="fw-600 mb-2">Danger</h6>
                            <p className="fz-font-md neutral-600 mb-0">
                                Roughly half its neighbors are from the majority class — it sits right on the
                                decision boundary. <strong>These are the points Borderline-SMOTE oversamples.</strong>
                            </p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="border-100 rounded-2 bg-neutral-0 p-4 h-100">
                            <h6 className="fw-600 mb-2">Noise</h6>
                            <p className="fz-font-md neutral-600 mb-0">
                                All neighbors belong to the majority class — likely an outlier or mislabeled point.
                                It's excluded from oversampling entirely.
                            </p>
                        </div>
                    </div>
                </div>
                <p className="fz-font-lg neutral-900 mb-4">
                    Only points labeled "danger" get the SMOTE interpolation treatment. The result is a much more
                    targeted set of synthetic examples, concentrated exactly where they help the classifier
                    sharpen its decision boundary — instead of spread evenly (and somewhat wastefully) across the
                    whole minority class.
                </p>

                <h2 className="fw-600 mt-5 mb-3">Borderline-SMOTE1 vs Borderline-SMOTE2</h2>
                <p className="fz-font-lg neutral-900 mb-4">
                    The original paper describes two variants that differ in where the interpolation partner comes
                    from:
                </p>
                <ul className="fz-font-lg neutral-900 mb-4">
                    <li className="mb-2">
                        <strong>Borderline-SMOTE1</strong> interpolates only between a "danger" point and its
                        minority-class neighbors — functionally identical to standard SMOTE, just restricted to
                        boundary points.
                    </li>
                    <li>
                        <strong>Borderline-SMOTE2</strong> also allows interpolation with the point's{" "}
                        <em>majority</em>-class neighbors, but pulls the synthetic point closer to the original
                        minority point (using a smaller λ), so it stays on the minority side of the boundary
                        rather than drifting into majority territory.
                    </li>
                </ul>

                <h2 className="fw-600 mt-5 mb-3">Side-by-Side Comparison</h2>
                <div className="table-responsive mb-4">
                    <table className="table align-middle">
                        <thead>
                            <tr>
                                <th>Aspect</th>
                                <th>SMOTE</th>
                                <th>Borderline-SMOTE</th>
                            </tr>
                        </thead>
                        <tbody className="fz-font-md">
                            <tr>
                                <td>Which points get oversampled</td>
                                <td>All minority-class points</td>
                                <td>Only "danger" (borderline) points</td>
                            </tr>
                            <tr>
                                <td>Handles noisy/outlier points</td>
                                <td>No — can amplify noise</td>
                                <td>Yes — noise points are excluded</td>
                            </tr>
                            <tr>
                                <td>Computational cost</td>
                                <td>Lower</td>
                                <td>Slightly higher (extra neighbor classification step)</td>
                            </tr>
                            <tr>
                                <td>Best suited for</td>
                                <td>Cleanly separated, moderately imbalanced data</td>
                                <td>Overlapping classes with a fuzzy decision boundary</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h2 className="fw-600 mt-5 mb-3">Which One Should You Use?</h2>
                <p className="fz-font-lg neutral-900 mb-4">
                    If your minority and majority classes are reasonably well separated, plain SMOTE is often
                    sufficient and simpler to reason about. If your classes overlap significantly — which is
                    common in fraud detection, medical diagnosis, and text classification — Borderline-SMOTE
                    typically produces a tighter, more useful decision boundary, because it stops wasting
                    synthetic examples on regions the model already handles well.
                </p>
                <p className="fz-font-lg neutral-900 mb-0">
                    Both are available in Python's <code>imbalanced-learn</code> library (
                    <code>BorderlineSMOTE</code>), making it easy to try both and compare on a validation set
                    before committing. Next in this series, we look at ADASYN — a related technique that takes a
                    different approach to the same underlying problem: deciding <em>where</em> to focus synthetic
                    oversampling.{" "}
                    <Link to="/contact-2">Talk to AICE XPERT</Link> if you'd like help choosing and validating the
                    right resampling strategy for your dataset.
                </p>
            </BlogPostLayout>
        </>
    );
}
