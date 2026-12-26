import { useTheme } from './shared/theme/useTheme.js';
import { useAppleReveal } from './shared/hooks/useAppleReveal.js';
import { Navbar } from './shared/Navbar.jsx';
import { Footer } from './shared/Footer.jsx';
import { FloatingZaloButton } from './shared/ui/FloatingZaloButton.jsx';
import { ScrollProgressRail } from './shared/ui/ScrollProgressRail.jsx';
import { HeroSection } from './features/hero/HeroSection.jsx';
import { WorkflowSection } from './features/workflow/WorkflowSection.jsx';
import { FeaturesSection } from './features/features-grid/FeaturesSection.jsx';
import { PricingSection } from './features/pricing/PricingSection.jsx';
import { usePackages } from './features/pricing/usePackages.js';
import { TrustSection } from './features/trust/TrustSection.jsx';
import { FaqSection } from './features/faq/FaqSection.jsx';
import { SignupSection } from './features/signup/SignupSection.jsx';

/**
 * Clean, easy-to-read F&B technology showcase landing page.
 */
function App() {
  const { isDark, toggleTheme } = useTheme();
  const packagesState = usePackages();
  useAppleReveal();

  return (
    <div className="min-h-screen transition-colors">
      <a href="#main-content" className="skip-link">
        Chuyển đến nội dung chính
      </a>
      <ScrollProgressRail />

      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <HeroSection isDark={isDark} onToggleTheme={toggleTheme} />
        <WorkflowSection />
        <FeaturesSection />
        <PricingSection {...packagesState} />
        <TrustSection packageGroupCount={packagesState.sortedTypes.length || 6} />
        <FaqSection />
        <SignupSection />
      </main>

      <Footer />
      <FloatingZaloButton />
    </div>
  );
}

export default App;
