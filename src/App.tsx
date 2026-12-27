import React, { useCallback, useEffect, useState } from 'react';
import { LayoutGroup, MotionConfig } from 'framer-motion';
import { useLens } from './hooks/useLens';
import { useTheme } from './hooks/useTheme';
import { useLocalBookmarks } from './hooks/useLocalBookmarks';
import { InquiryContext } from './types/nexus';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StakeholderWorkspace } from './components/StakeholderWorkspace';
import { StreakArenaStudio } from './components/StreakArenaStudio';
import { SignatureLabsStrip } from './components/SignatureLabsStrip';
import { ProgramsExplorer } from './components/ProgramsExplorer';
import { EcosystemBridgeMatrix } from './components/EcosystemBridgeMatrix';
import { AboutAndFaqSection } from './components/AboutAndFaqSection';
import { FloatingLensDock } from './components/FloatingLensDock';
import { CommandPalette } from './components/CommandPalette';
import { ActionDrawerModal } from './components/ActionDrawerModal';
import { CmsSchemaModal } from './components/CmsSchemaModal';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const { lens, setLens, lensConfig } = useLens();
  const { theme, toggleTheme } = useTheme();
  const { bookmarks, toggleBookmark, isBookmarked } = useLocalBookmarks();

  const [commandOpen, setCommandOpen] = useState(false);
  const [cmsModalOpen, setCmsModalOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryContext, setInquiryContext] = useState<InquiryContext>({ lens: 'students' });

  const openInquiry = useCallback((ctx: InquiryContext) => {
    setInquiryContext(ctx);
    setInquiryOpen(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <div className="min-h-screen bg-canvas text-ink flex flex-col">
          <Navbar
            lens={lens}
            onLensChange={setLens}
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenCommand={() => setCommandOpen(true)}
            onOpenInquiry={openInquiry}
            bookmarkCount={bookmarks.length}
          />

          <main className="flex-1">
            <HeroSection
              lens={lens}
              lensConfig={lensConfig}
              onLensChange={setLens}
              onOpenInquiry={openInquiry}
              theme={theme}
            />

            <StakeholderWorkspace
              lens={lens}
              onLensChange={setLens}
              onOpenInquiry={openInquiry}
            />

            <StreakArenaStudio
              accentHex={lensConfig.accentHex}
              onOpenInquiry={openInquiry}
            />

            <SignatureLabsStrip
              accentHex={lensConfig.accentHex}
              onOpenInquiry={openInquiry}
            />

            <ProgramsExplorer
              lens={lens}
              accentHex={lensConfig.accentHex}
              bookmarks={bookmarks}
              isBookmarked={isBookmarked}
              onToggleBookmark={toggleBookmark}
              onOpenInquiry={openInquiry}
            />

            <EcosystemBridgeMatrix activeLens={lens} onSelectLens={setLens} />

            <AboutAndFaqSection
              accentHex={lensConfig.accentHex}
              onOpenInquiry={openInquiry}
            />
          </main>

          <Footer
            lens={lens}
            accentHex={lensConfig.accentHex}
            onSelectLens={setLens}
            onOpenCommand={() => setCommandOpen(true)}
            onOpenCmsModal={() => setCmsModalOpen(true)}
            onOpenInquiry={openInquiry}
          />

          <FloatingLensDock
            lens={lens}
            accentHex={lensConfig.accentHex}
            onLensChange={setLens}
          />

          <CommandPalette
            open={commandOpen}
            onClose={() => setCommandOpen(false)}
            lens={lens}
            onSelectLens={setLens}
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenInquiry={openInquiry}
            onOpenCmsModal={() => setCmsModalOpen(true)}
          />

          <ActionDrawerModal
            open={inquiryOpen}
            initialContext={inquiryContext}
            onClose={() => setInquiryOpen(false)}
          />

          <CmsSchemaModal
            open={cmsModalOpen}
            onClose={() => setCmsModalOpen(false)}
            accentHex={lensConfig.accentHex}
          />
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
};

export default App;
