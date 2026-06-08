import PageMeta from "@/seo/PageMeta";
import ServiceDetailLayout from "@/shared/services/ServiceDetailLayout";

export default function MachineLearningPage() {
    return (
        <>
            <PageMeta
                title="Machine Learning Services - AICE XPERT"
                description="Machine learning model development, MLOps, and deployment — from predictive analytics to production-grade models built with Python, TensorFlow, and PyTorch."
            />
            <ServiceDetailLayout
                title="Machine Learning"
                excerpt="Launching a model is just the start. We build machine learning systems designed for production — with the MLOps, monitoring, and retraining support needed to keep them performing."
                capabilities={[
                    { title: "Model development", description: "Custom models built around your actual data and business problem, not a generic template." },
                    { title: "Predictive analytics", description: "Forecasting, risk scoring, and demand prediction models that turn historical data into decisions." },
                    { title: "MLOps & deployment", description: "Reproducible training pipelines and production deployment — not a notebook that only runs on one laptop." },
                    { title: "Feature engineering", description: "Turning raw, messy data into the signal a model can actually learn from." },
                    { title: "Model monitoring & retraining", description: "Tracking drift and performance in production, with retraining pipelines so models don't quietly degrade." },
                    { title: "Data pipelines", description: "Reliable ETL and data infrastructure feeding clean, versioned data to your models." },
                ]}
                toolGroups={[
                    { category: "Languages & Frameworks", tools: ["Python", "TensorFlow", "PyTorch", "scikit-learn", "Keras"] },
                    { category: "Data & Experimentation", tools: ["NumPy", "Pandas", "Jupyter", "Apache Spark"] },
                    { category: "MLOps & Deployment", tools: ["MLflow", "Docker", "Kubernetes", "Azure ML"] },
                    { category: "Cloud Platforms", tools: ["Azure", "AWS", "Google Cloud"] },
                ]}
                relatedServices={[
                    { title: "Cloud Services", href: "/services/cloud-services" },
                    { title: "Automation & QA Testing", href: "/services/automation-testing" },
                ]}
            />
        </>
    );
}
