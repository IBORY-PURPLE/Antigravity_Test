import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ProjectsSection from '@/components/ProjectsSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-zinc-950 text-gray-900 dark:text-gray-100 overflow-hidden">
      <Navigation />

      <div className="pt-16">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
      </div>

      <footer className="py-12 border-t border-gray-200 dark:border-zinc-900 mt-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Designed with precision. Built with Next.js & Mantine.
          </p>
        </div>
      </footer>
    </main>
  );
}
