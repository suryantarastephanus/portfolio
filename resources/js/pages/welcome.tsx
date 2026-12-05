import AboutSection from '@/components/portfolio/AboutSection';
import AnimatedBackground from '@/components/portfolio/AnimatedBackground';
import ContactSection from '@/components/portfolio/ContactSection';
import Footer from '@/components/portfolio/Footer';
import HeroSection from '@/components/portfolio/HeroSection';
import Navbar from '@/components/portfolio/Navbar';
import PortfolioSection from '@/components/portfolio/PortfolioSection';
import type {
    Certificate,
    PortfolioComment,
    PortfolioStats,
    Project,
} from '@/types/portfolio';
import { Head } from '@inertiajs/react';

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
            <Head title="Teten.dev — Full-Stack Systems & QA Engineer" />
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
