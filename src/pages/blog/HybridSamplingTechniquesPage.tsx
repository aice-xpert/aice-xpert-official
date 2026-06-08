import { Link } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import BlogPostLayout from "@/shared/blog/BlogPostLayout";

export default function HybridSamplingTechniquesPage() {
    return (
        <>
            <PageMeta
                title="Hybrid Sampling Techniques for Imbalanced Data - AICE XPERT"
                description="Oversampling alone isn't always enough. Explore hybrid techniques like SMOTE+Tomek Links and SMOTE+ENN that combine oversampling with data cleaning."
            />
            <BlogPostLayout
                category="SMOTE & Imbalanced Learning"
                title="Hybrid Sampling Techniques for Imbalanced Data"
                excerpt="SMOTE and its variants solve one half of the imbalance problem. The other half — noisy, overlapping data left behind after oversampling — is where hybrid techniques take over."
                heroImage="https://images.pexels.com/photos/7109291/pexels-photo-7109291.jpeg?cs=srgb&dl=pexels-tiger-lily-7109291.jpg&fm=jpg&w=1600"
                heroImageAlt="A person reviewing a data chart on a computer screen, representing the process of cleaning and validating resampled data"
                heroImageCredit="Photo by Tiger Lily / Pexels"
                date="August 6, 2026"
                readTime="6 min read"
                tags={["Hybrid Sampling", "SMOTE", "Imbalanced Data"]}
                prevPost={{ title: "ADASYN vs SMOTE", href: "/blog/adasyn-vs-smote" }}
                nextPost={{ title: "Data Augmentation for Machine Learning", href: "/blog/data-augmentation-for-machine-learning" }}
            >
                <h2 className="fw-600 mt-5 mb-3">Why Oversampling Alone Isn't Always Enough</h2>
                <p className="fz-font-lg neutral-900 mb-4">
                    <Link to="/blog/what-is-smote-and-why-it-matters">SMOTE</Link> and its variants solve the
                    problem of too few minority examples by generating synthetic ones. But they don't solve a
                    second, related problem: many imbalanced datasets already contain noisy or ambiguous
                    examples — majority-class points that stray into minority territory, and vice versa — before
                    any oversampling even happens. Oversample on top of a noisy dataset, and you risk amplifying
                    that noise rather than fixing the imbalance.
                </p>
                <p className="fz-font-lg neutral-900 mb-4">
                    Hybrid sampling techniques address this by combining two complementary steps:{" "}
                    <strong>oversampling</strong> the minority class to fix the imbalance, followed by{" "}
                    <strong>undersampling as a cleaning step</strong> to remove ambiguous or overlapping points
                    that oversampling introduced or left behind. The two most established combinations are
                    SMOTE + Tomek Links and SMOTE + Edited Nearest Neighbors (ENN).
                </p>

                <h2 className="fw-600 mt-5 mb-3">SMOTE + Tomek Links</h2>
                <p className="fz-font-lg neutral-900 mb-4">
                    A <strong>Tomek Link</strong> is a pair of examples from opposite classes that are each
                    other's nearest neighbor — in other words, two points sitting right on top of each other
                    across the class boundary, with nothing else in between. These pairs are almost always
                    either borderline noise or mislabeled points, and removing them sharpens the boundary between
                    classes.
                </p>
                <p className="fz-font-lg neutral-900 mb-4">
                    The SMOTE + Tomek Links workflow is straightforward: first apply SMOTE to oversample the
                    minority class, then scan the resulting dataset for Tomek Link pairs and remove{" "}
                    <em>both</em> points in each pair (or, in some implementations, just the majority-class
                    point). The result is a dataset that is both balanced and has a cleaner, less overlapping
                    decision boundary than SMOTE alone would produce.
                </p>

                <h2 className="fw-600 mt-5 mb-3">SMOTE + Edited Nearest Neighbors (ENN)</h2>
                <p className="fz-font-lg neutral-900 mb-4">
                    ENN takes a broader cleaning approach than Tomek Links. For every example in the dataset, it
                    checks whether the majority of its <em>k</em> nearest neighbors belong to a different class.
                    If they do, that example is removed as likely noise. Applied after SMOTE, ENN tends to remove
                    more points than Tomek Links — including some legitimate synthetic examples that landed in
                    ambiguous territory — which produces a smaller but typically cleaner resampled dataset.
                </p>
                <p className="fz-font-lg neutral-900 mb-4">
                    In empirical comparisons, SMOTE + ENN often outperforms both plain SMOTE and SMOTE + Tomek
                    Links on datasets with heavy class overlap, precisely because its cleaning step is more
                    aggressive. The trade-off is a higher risk of discarding informative minority examples along
                    with the noise, particularly on smaller datasets.
                </p>

                <h2 className="fw-600 mt-5 mb-3">Comparing the Approaches</h2>
                <div className="table-responsive mb-4">
                    <table className="table align-middle">
                        <thead>
                            <tr>
                                <th>Technique</th>
                                <th>Cleaning step</th>
                                <th>Aggressiveness</th>
                                <th>Best for</th>
                            </tr>
                        </thead>
                        <tbody className="fz-font-md">
                            <tr>
                                <td>SMOTE (alone)</td>
                                <td>None</td>
                                <td>—</td>
                                <td>Clean, well-separated data</td>
                            </tr>
                            <tr>
                                <td>SMOTE + Tomek Links</td>
                                <td>Removes only directly-touching opposite-class pairs</td>
                                <td>Conservative</td>
                                <td>Sharpening a mostly-clean boundary</td>
                            </tr>
                            <tr>
                                <td>SMOTE + ENN</td>
                                <td>Removes any point whose neighborhood disagrees with its label</td>
                                <td>Aggressive</td>
                                <td>Heavily overlapping, noisy classes</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h2 className="fw-600 mt-5 mb-3">A Practical Workflow</h2>
                <ol className="fz-font-lg neutral-900 mb-4">
                    <li className="mb-2">
                        Split your data into training and validation sets <strong>before</strong> any resampling —
                        resampling should never touch the validation or test set.
                    </li>
                    <li className="mb-2">
                        Apply SMOTE (or a variant like Borderline-SMOTE or ADASYN) to the training set only.
                    </li>
                    <li className="mb-2">
                        Apply Tomek Links or ENN as a cleaning pass on the resampled training set.
                    </li>
                    <li className="mb-2">
                        Train your model, then evaluate on the untouched validation set using precision, recall,
                        F1, and PR-AUC — not accuracy.
                    </li>
                    <li>
                        Compare against plain SMOTE and each hybrid variant, and pick whichever combination
                        actually improves your validation metric — there is no universally "best" choice.
                    </li>
                </ol>
                <div className="border-100 rounded-2 bg-neutral-950 changeless p-4 mb-4">
                    <pre className="mb-0 fz-font-md" style={{ color: "#f2f2f2", whiteSpace: "pre-wrap" }}>
{`from imblearn.combine import SMOTETomek, SMOTEENN

X_res, y_res = SMOTETomek(random_state=42).fit_resample(X_train, y_train)
# or
X_res, y_res = SMOTEENN(random_state=42).fit_resample(X_train, y_train)`}
                    </pre>
                </div>
                <p className="fz-font-lg neutral-900 mb-0">
                    Hybrid sampling is a reminder that resampling isn't just about generating more minority
                    examples — it's about producing a dataset the model can actually learn a clean boundary from.
                    That same principle — going beyond simple oversampling toward more deliberate data
                    engineering — is exactly where the next article in this series picks up, as we widen the lens
                    from imbalance-specific resampling to{" "}
                    <Link to="/blog/data-augmentation-for-machine-learning">data augmentation</Link> more broadly.
                    Need help building a resampling pipeline that's actually validated on your data, not just
                    copied from a tutorial? <Link to="/contact-2">AICE XPERT can help</Link>.
                </p>
            </BlogPostLayout>
        </>
    );
}
