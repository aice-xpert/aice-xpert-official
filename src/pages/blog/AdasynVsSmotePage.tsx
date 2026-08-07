import { Link } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import BlogPostLayout from "@/shared/blog/BlogPostLayout";

export default function AdasynVsSmotePage() {
    return (
        <>
            <PageMeta
                title="ADASYN vs SMOTE: Adaptive Synthetic Sampling Explained - AICE XPERT"
                description="ADASYN adapts how many synthetic samples to generate based on how hard each region is to learn. See how it compares to SMOTE and when it wins."
            />
            <BlogPostLayout
                category="SMOTE & Imbalanced Learning"
                title="ADASYN vs SMOTE: Adaptive Synthetic Sampling Explained"
                excerpt="SMOTE oversamples every minority region by the same amount. ADASYN asks a better question first: which regions are actually hard to learn — and generates more synthetic data exactly there."
                heroImage="https://images.pexels.com/photos/17484970/pexels-photo-17484970.png?cs=srgb&dl=pexels-googledeepmind-17484970.jpg&fm=jpg&w=1600"
                heroImageAlt="Colorful abstract 3D rendering representing adaptive, density-based pattern generation"
                heroImageCredit="Illustration by Khyati Trehan / Google DeepMind, via Pexels"
                date="August 6, 2026"
                readTime="7 min read"
                tags={["ADASYN", "SMOTE", "Imbalanced Data"]}
                prevPost={{ title: "Borderline-SMOTE vs SMOTE", href: "/blog/borderline-smote-vs-smote" }}
                nextPost={{ title: "Hybrid Sampling Techniques", href: "/blog/hybrid-sampling-techniques" }}
            >
                <h2 className="fw-600 mt-5 mb-3">The Idea Behind ADASYN</h2>
                <p className="fz-font-lg neutral-900 mb-4">
                    ADASYN — short for <strong>Adaptive Synthetic Sampling</strong> — was introduced by He, Bai,
                    Garcia, and Li in 2008 as a direct response to a limitation shared by both SMOTE and{" "}
                    <Link to="/blog/borderline-smote-vs-smote">Borderline-SMOTE</Link>: neither technique adjusts
                    <em> how many</em> synthetic points to generate based on how difficult a particular region of
                    the minority class actually is to learn.
                </p>
                <p className="fz-font-lg neutral-900 mb-4">
                    ADASYN's core insight is simple: minority-class examples that are surrounded by majority-class
                    neighbors are harder for a classifier to learn correctly than minority examples surrounded by
                    other minority examples. So instead of oversampling uniformly, ADASYN generates{" "}
                    <strong>more synthetic data for the hard regions and less for the easy ones</strong> — it
                    adapts the oversampling density to the local learning difficulty.
                </p>

                <h2 className="fw-600 mt-5 mb-3">How ADASYN Works</h2>
                <ol className="fz-font-lg neutral-900 mb-4">
                    <li className="mb-2">
                        For each minority-class point, find its <em>k</em> nearest neighbors across the full
                        dataset (majority and minority combined).
                    </li>
                    <li className="mb-2">
                        Calculate a <strong>ratio</strong>, <em>r<sub>i</sub></em>, for each point: the proportion
                        of its neighbors that belong to the majority class. A point deep in majority territory
                        gets a high ratio; a point surrounded by its own class gets a low one.
                    </li>
                    <li className="mb-2">
                        Normalize these ratios into a distribution that sums to 1, so each point's ratio reflects
                        its share of the total "difficulty" across the minority class.
                    </li>
                    <li className="mb-2">
                        Use that distribution to decide how many synthetic examples to generate for each point —
                        points with a higher ratio (harder, more boundary-adjacent) receive proportionally more
                        synthetic neighbors, generated the same way as SMOTE's interpolation formula.
                    </li>
                </ol>
                <p className="fz-font-lg neutral-900 mb-4">
                    The practical effect: ADASYN automatically shifts the classifier's attention toward the
                    examples it would otherwise get wrong, without requiring you to manually tune where
                    oversampling should be concentrated.
                </p>

                <h2 className="fw-600 mt-5 mb-3">ADASYN vs SMOTE vs Borderline-SMOTE</h2>
                <div className="table-responsive mb-4">
                    <table className="table align-middle">
                        <thead>
                            <tr>
                                <th>Technique</th>
                                <th>How it decides where to oversample</th>
                                <th>Synthetic points per region</th>
                            </tr>
                        </thead>
                        <tbody className="fz-font-md">
                            <tr>
                                <td>SMOTE</td>
                                <td>Uniform — every minority point is equally eligible</td>
                                <td>Equal everywhere</td>
                            </tr>
                            <tr>
                                <td>Borderline-SMOTE</td>
                                <td>Binary — a point is either "danger" (boundary) or not</td>
                                <td>Zero outside the boundary, equal within it</td>
                            </tr>
                            <tr>
                                <td>ADASYN</td>
                                <td>Continuous — weighted by local class density ratio</td>
                                <td>Proportional to difficulty; harder regions get more</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h2 className="fw-600 mt-5 mb-3">Trade-offs to Be Aware Of</h2>
                <p className="fz-font-lg neutral-900 mb-4">
                    ADASYN's adaptivity is also its biggest risk. Because it generates more synthetic points in
                    exactly the regions where minority and majority classes overlap most, it can end up placing
                    synthetic examples very close to — or even inside — majority-class territory, especially in
                    noisy datasets. This can blur the decision boundary rather than sharpen it, which is the
                    opposite of what you want. Borderline-SMOTE's explicit "noise" filtering step (excluding
                    points fully surrounded by the majority class) gives it a natural safeguard that ADASYN
                    doesn't have by default.
                </p>
                <p className="fz-font-lg neutral-900 mb-4">
                    In practice, this means ADASYN tends to perform best on datasets where class overlap is
                    moderate and label quality is high — situations where "harder" really does mean "more
                    informative" rather than "mislabeled" or "outlier."
                </p>

                <h2 className="fw-600 mt-5 mb-3">Choosing Between Them</h2>
                <ul className="fz-font-lg neutral-900 mb-0">
                    <li className="mb-2">
                        <strong>Start with SMOTE</strong> as a baseline — it's simple, fast, and well understood.
                    </li>
                    <li className="mb-2">
                        <strong>Move to Borderline-SMOTE</strong> if your classes overlap and you suspect some
                        minority points are outliers or noise.
                    </li>
                    <li className="mb-2">
                        <strong>Try ADASYN</strong> when you want the model to focus disproportionately on the
                        hardest-to-classify minority examples, and your labels are relatively clean.
                    </li>
                    <li>
                        <strong>Validate empirically</strong> — all three are a few lines of code in{" "}
                        <code>imbalanced-learn</code>, so the fastest path to the right answer is usually to run
                        all three against your validation metric of choice (F1, PR-AUC) rather than guessing in
                        advance.
                    </li>
                </ul>
                <p className="fz-font-lg neutral-900 mt-4 mb-0">
                    Sometimes the best answer isn't picking one technique — it's combining resampling with data
                    cleaning. That's exactly what we cover next, in our guide to{" "}
                    <Link to="/blog/hybrid-sampling-techniques">hybrid sampling techniques</Link>. If you'd rather
                    have a team handle this evaluation for you, <Link to="/contact-2">reach out to AICE XPERT</Link>{" "}
                    — this kind of model tuning is exactly what we do.
                </p>
            </BlogPostLayout>
        </>
    );
}
