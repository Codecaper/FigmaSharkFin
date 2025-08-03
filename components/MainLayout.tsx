import { Hero } from "./Hero";
import { InteractiveViewer } from "./InteractiveViewer";
import { ProductGallery } from "./ProductGallery";
import { VotingSection } from "./VotingSection";
import { ProductDescription } from "./ProductDescription";
import { MetalsPricing } from "./MetalsPricing";
import { DonationSection } from "./DonationSection";
import { BrandStory } from "./BrandStory";
import { Footer } from "./Footer";
import { Toaster } from "./ui/sonner";
import { APP_CONSTANTS } from "../utils/appConstants";

interface MainLayoutProps {
  onEmailSubmit: (email: string, isNew: boolean) => void;
  totalEmailCount: number;
}

export function MainLayout({ onEmailSubmit, totalEmailCount }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <InteractiveViewer />
      <ProductGallery />
      <VotingSection />
      <ProductDescription />
      
      <MetalsPricing />
      <DonationSection />
      <BrandStory />
      <Footer />
      
      {/* Toast Notifications */}
      <Toaster 
        position={APP_CONSTANTS.TOAST_POSITION}
        toastOptions={{
          style: APP_CONSTANTS.TOAST_STYLES,
        }}
      />
    </div>
  );
}