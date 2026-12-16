import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { ButtonLink } from "@/components/ui/button-link";
import { freeToday, plusFree, plusPlans, usd } from "@/data/shop";

export function Pricing() {
  const annual = plusPlans.find((plan) => plan.id === "annual")!;
  return (
    <section id="pricing" className="border-t border-ink/10 bg-bg-alt/50 py-20 sm:py-28 lg:py-32">
      <Container>
        <SectionHeader eyebrow="Pricing" heading="What’s free for students?" sub={plusFree} />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8">
          <article className="flex flex-col rounded-[2rem] border border-kept/25 bg-surface p-7 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-kept">Free</p>
            <h3 className="mt-4 font-display text-4xl text-ink">Screen time essentials</h3>
            <ul className="my-6 space-y-3">
              {freeToday.map((item) => <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-body"><Check aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-kept" />{item}</li>)}
            </ul>
            <ButtonLink href="#download" className="mt-auto self-start">Choose your device</ButtonLink>
          </article>
          <article className="flex flex-col items-start rounded-[2rem] border border-ink/10 bg-bg-alt p-7 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-deep">In-app purchase</p>
            <h3 className="mt-4 font-display text-4xl text-ink">Mivo Plus</h3>
            <p className="mt-4 text-sm leading-relaxed text-ink-body">Keep earning scroll time after your first seven days of study. Plus includes Mivo Still, Replay mode, weekly experiments and daily attention receipts.</p>
            <p className="mt-6 text-sm text-ink-body"><span className="text-2xl font-semibold text-ink">{usd(annual.price)}</span> per year in the U.S.</p>
            <p className="mb-6 mt-2 text-xs text-ink-muted">Monthly and lifetime plans are also available on iPhone.</p>
            <ButtonLink href="/pricing" variant="secondary" className="mt-auto">See what&apos;s free &amp; Plus pricing</ButtonLink>
          </article>
        </div>
      </Container>
    </section>
  );
}
