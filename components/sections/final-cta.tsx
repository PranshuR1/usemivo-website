import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { PlatformDownloads } from "@/components/platform-downloads";

export function FinalCta() {
  return (
    <section id="download" className="bg-espresso py-20 sm:py-28 lg:py-32">
      <Container>
        <SectionHeader onDark eyebrow="Screen time for students" heading="Ready for your next study break?" sub="Start on iPhone to set app limits and earn scroll time. Add Mivo to your laptop to track focused work." />
        <div className="mt-12 sm:mt-16"><PlatformDownloads /></div>
      </Container>
    </section>
  );
}
