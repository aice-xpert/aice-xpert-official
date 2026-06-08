import PageMeta from "@/seo/PageMeta";
import ServiceDetailLayout from "@/shared/services/ServiceDetailLayout";

export default function MobileAppDevelopmentPage() {
    return (
        <>
            <PageMeta
                title="Mobile App Development Services - AICE XPERT"
                description="Native iOS/Android and cross-platform mobile app development with React Native and Flutter — built for real users, not app-store screenshots."
            />
            <ServiceDetailLayout
                title="Mobile App Development"
                excerpt="We build iOS and Android apps — native where it matters, cross-platform where it saves real time and budget — architected to handle real users and real scale."
                capabilities={[
                    { title: "Cross-platform apps", description: "One codebase, native performance, shipped to iOS and Android from day one." },
                    { title: "Native development", description: "Swift/iOS and Kotlin/Android when platform-specific performance or APIs demand it." },
                    { title: "Backend & APIs", description: "The server-side services your app actually needs — auth, sync, push, payments." },
                    { title: "App store delivery", description: "Submission, review handling, and release management for the App Store and Play Store." },
                    { title: "Offline-first architecture", description: "Local-first data sync for apps that need to work without a reliable connection." },
                    { title: "Post-launch support", description: "Crash monitoring, OS-version compatibility updates, and ongoing feature work." },
                ]}
                toolGroups={[
                    { category: "Cross-platform", tools: ["React Native", "Flutter", "Expo"] },
                    { category: "Native", tools: ["Swift", "Kotlin", "SwiftUI", "Jetpack Compose"] },
                    { category: "Backend", tools: ["Node.js", ".NET", "Firebase", "Azure Mobile Apps"] },
                    { category: "Tooling", tools: ["Fastlane", "TestFlight", "App Center", "CI/CD"] },
                ]}
                relatedServices={[
                    { title: "Web Development", href: "/services/web-development" },
                    { title: "Cloud Services", href: "/services/cloud-services" },
                ]}
            />
        </>
    );
}
