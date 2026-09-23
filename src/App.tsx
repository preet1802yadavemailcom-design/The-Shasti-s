import { useState, useEffect } from 'react';
import { DormProvider } from './context/DormContext';
import { useDorm } from './context/useDorm';
import { AnnouncementBar } from './components/AnnouncementBar';
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { BookingPage } from './components/BookingPage';
import { Navbar } from './components/Navbar';
import { MobileMenu } from './components/MobileMenu';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { AboutSection } from './components/AboutSection';
import { CurtainSimulator } from './components/CurtainSimulator';
import { BunkExplorer } from './components/BunkExplorer';
import { BunkFloorplan } from './components/BunkFloorplan';
import { PhotoGallery } from './components/PhotoGallery';
import { Amenities } from './components/Amenities';
import { ValueComparison } from './components/ValueComparison';
import { TransitGuide } from './components/TransitGuide';
import { WalkabilityRadar } from './components/WalkabilityRadar';
import { PackingChecklist } from './components/PackingChecklist';
import { ExperienceSection } from './components/ExperienceSection';
import { NeighborhoodPulse } from './components/NeighborhoodPulse';
import { LocationSection } from './components/LocationSection';
import { FaqSection } from './components/FaqSection';
import { BookingForm } from './components/BookingForm';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { TripCostCalculator } from './components/TripCostCalculator';
import { HostSanctuary } from './components/HostSanctuary';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import { WhatsAppButton } from './components/WhatsAppButton';
import { LiveBookingBeacon } from './components/LiveBookingBeacon';

function MainContent() {
  const { state, isAuthenticated } = useDorm();
  const { sectionVisibility } = state;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentHash, setCurrentHash] = useState(() => window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Dedicated Booking Page Route Handler (Zero confusion, standalone dedicated experience)
  if (currentHash === '#/book' || currentHash.startsWith('#/book')) {
    return (
      <BookingPage
        onBack={() => {
          window.location.hash = '';
          window.scrollTo(0, 0);
        }}
      />
    );
  }

  // Admin Route Handler
  if (currentHash === '#/admin' || currentHash.startsWith('#/admin')) {
    if (isAuthenticated) {
      return <AdminDashboard onBackToPublic={() => { window.location.hash = ''; }} />;
    }
    return <AdminLogin onBackToPublic={() => { window.location.hash = ''; }} />;
  }

  return (
    <div className="min-h-screen bg-[#F7F4EC] text-[#1C2923] flex flex-col font-sans selection:bg-[#123B2A] selection:text-[#F7F4EC]">
      {/* Top Urgent Mountain Broadcast Bar */}
      <AnnouncementBar />

      {/* Top Header & Navigation with Soundscape & Live Clock */}
      <Navbar
        isMobileMenuOpen={isMobileMenuOpen}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      {/* Mobile Drawer Navigation */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Page Storytelling Architecture */}
      <main className="flex-1">
        {/* 1. Cinematic Hero with Altitude, IST Clock, and Live Availability */}
        <Hero />

        {/* 2. Value & Trust Strip */}
        <TrustStrip />

        {/* 3. About & Story Section */}
        <AboutSection />

        {/* 4. [SHOWSTOPPER] Interactive Drag-to-Slide Privacy Curtain Simulator */}
        {sectionVisibility.curtainSimulator && (
          <div id="curtain-simulator">
            <CurtainSimulator />
          </div>
        )}

        {/* 5. [INTERACTIVE] Bunk Sanctuary Tour with 5 Clickable Hotspots */}
        <BunkExplorer />

        {/* 6. [ARCHITECTURAL] Interactive 2D Bunk Pod Floorplan */}
        {sectionVisibility.bunkFloorplan && <BunkFloorplan />}

        {/* 7. Photo Story & Asymmetric Magazine Mosaic */}
        <PhotoGallery />

        {/* 8. Curated Amenities with Typographic Watermarks & Micro-Simulators */}
        {sectionVisibility.amenities && <Amenities />}

        {/* 9. [PERSPECTIVE] Honest Shillong Value Comparison Matrix */}
        {sectionVisibility.valueComparison && (
          <div id="value-comparison">
            <ValueComparison />
          </div>
        )}

        {/* 10. [TRANSIT WISDOM] Mountain Transit Guide & Police Bazar Math */}
        {sectionVisibility.transitGuide && <TransitGuide />}

        {/* 11. [INTERACTIVE ECONOMICS] Shillong Trip Budget & Savings Calculator */}
        {sectionVisibility.tripCalculator && <TripCostCalculator />}

        {/* 12. [PROXIMITY RADAR] Police Bazar Walkability & Distance Radar */}
        {sectionVisibility.walkabilityRadar && <WalkabilityRadar />}

        {/* 13. [TRAVELER UTILITY] Shillong & Dormitory Packing Checklist */}
        {sectionVisibility.packingChecklist && <PackingChecklist />}

        {/* 14. Shillong Destination Experience */}
        {sectionVisibility.experienceSection && <ExperienceSection />}

        {/* 15. 24 Hours with The Shasti's as Your Strategic Base */}
        <NeighborhoodPulse />

        {/* 16. Location, Hours, Coordinates & Map */}
        <LocationSection />

        {/* 17. [HONEST CLARIFICATIONS] Searchable FAQ & Direct Host Accordion */}
        {sectionVisibility.faqSection && <FaqSection />}

        {/* 18. [MOUNTAIN GUARANTEES] 4 Host Commitments & Quiet Zone */}
        <HostSanctuary />

        {/* 19. WhatsApp Direct Booking Engine with Instant QR & Bunk Selector */}
        <BookingForm />

        {/* 20. Final Call-to-Action */}
        <FinalCTA />
      </main>

      {/* 21. Boutique Minimal Footer */}
      <Footer />

      {/* 22. Live Booking Activity Toast Beacon (Bottom-Left) */}
      {sectionVisibility.liveBeacon && <LiveBookingBeacon />}

      {/* 23. Floating WhatsApp Concierge Button (Bottom-Right) */}
      <WhatsAppButton />

      {/* 24. [FAST TRAVEL HUD] Keyboard Shortcuts & Quick Nav Dialog */}
      <KeyboardShortcutsModal />
    </div>
  );
}

export function App() {
  return (
    <DormProvider>
      <MainContent />
    </DormProvider>
  );
}

export default App;
