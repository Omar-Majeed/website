import { DealsPreview } from '@/components/home/DealsPreview';
import { FeaturedMenu } from '@/components/home/FeaturedMenu';
import { FinalOrder } from '@/components/home/FinalOrder';
import { HeroSection } from '@/components/home/HeroSection';
import { MenuMarquee } from '@/components/home/MenuMarquee';
import { RangeExplorer } from '@/components/home/RangeExplorer';
import { ReviewsSection } from '@/components/home/ReviewsSection';
import { SauceLab } from '@/components/home/SauceLab';
import { StorySection } from '@/components/home/StorySection';
import { VisitSection } from '@/components/home/VisitSection';
import { MobileDock } from '@/components/layout/MobileDock';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <HeroSection />
      <MenuMarquee />
      <FeaturedMenu />
      <SauceLab />
      <RangeExplorer />
      <DealsPreview />
      <StorySection />
      <ReviewsSection />
      <VisitSection />
      <FinalOrder />
      <SiteFooter />
      <MobileDock />
    </main>
  );
}
