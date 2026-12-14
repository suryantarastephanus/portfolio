import AboutSection from '@/components/portfolio/AboutSection';
import AnimatedBackground from '@/components/portfolio/AnimatedBackground';
import ContactSection from '@/components/portfolio/ContactSection';
import Footer from '@/components/portfolio/Footer';
import HeroSection from '@/components/portfolio/HeroSection';
import Navbar from '@/components/portfolio/Navbar';
import PortfolioSection from '@/components/portfolio/PortfolioSection';
import SeoHead from '@/components/SeoHead';
import type {
    Certificate,
    PortfolioComment,
    PortfolioStats,
    Project,
} from '@/types/portfolio';

interface WelcomeProps {
    projects: Project[];
    certificates: Certificate[];
    comments: PortfolioComment[];
    stats: PortfolioStats;
}

export default function Welcome({
    projects,
    certificates,
    comments,
    stats,
}: WelcomeProps) {
    return (
        <div className="portfolio-shell relative min-h-screen overflow-x-hidden">
            <SeoHead
                title="Teten.dev — Full-Stack Systems & QA Engineer"
                description="Portfolio Suryantara Stephanus (Teten), Full-Stack & QA Engineer. Merancang, menguji, dan mengelola aplikasi Laravel, React, POS, properti AI, dan cloud."
                keywords="Suryantara Stephanus, Teten, Teten.dev, Full-Stack Developer, QA Engineer, Laravel, React, Inertia, Cloud Infrastructure, Portfolio"
            />
            <AnimatedBackground />
            <Navbar />

            <main className="relative z-10">
                <HeroSection projects={projects} />
                <AboutSection stats={stats} />
                <PortfolioSection
                    projects={projects}
                    certificates={certificates}
                />
                <ContactSection comments={comments} />
            </main>

            <Footer />
        </div>
    );
}
