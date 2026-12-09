import ScrollReveal from "@/components/ScrollReveal";
import GlassCard from "@/components/GlassCard";
import { Shield } from "lucide-react";

const PrivacyPolicy = () => (
  <div>
    <section className="section-padding pt-32 pb-16 text-center">
      <div className="container-narrow">
        <ScrollReveal>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-sm text-primary mb-6">
            <Shield className="w-4 h-4" /> Legal
          </span>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6">
            Privacy <span className="serif-italic text-gradient">Policy</span>
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your privacy matters to us. Please read this policy to understand how we handle your information and our course delivery practices.
          </p>
        </ScrollReveal>
      </div>
    </section>

    <section className="section-padding pt-0">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <GlassCard hover={false} className="mb-8 border-primary/20">
            <h3 className="font-display font-bold text-lg mb-3 text-foreground">⚠️ Important Notice</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              All course roadmaps, curricula, and content described on this website are provided for informational purposes only and are subject to modification. The actual learning path, modules, and materials delivered may be adjusted based on each student's individual goals, prior experience, learning needs, and progress. AgenticMyze reserves full discretion to tailor the educational experience to best serve each student.
            </p>
          </GlassCard>
        </ScrollReveal>

        <ScrollReveal delay={50}>
          <GlassCard hover={false} className="mb-8 border-primary/20">
            <h3 className="font-display font-bold text-lg mb-3 text-foreground">💰 Refund Policy</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              Growth Catalyst includes 1 client guaranteed in 60 days, and Scale includes 2 clients guaranteed in 60 days. Both packages include a refund guarantee if results do not come. Quick-Scale is recorded training and does not include a client or refund guarantee. Enterprise guarantees 5 clients for eligible businesses; a delivery timeframe is not specified, and the offer starts with a direct 1-on-1 Zoom call with the business owner.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              However, if you do not receive the promised value and clients as outlined in your selected package, the remaining clients will be transferred to you without any obligations or additional charges. Our commitment is to deliver what we promise.
            </p>
          </GlassCard>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <p className="text-xs text-muted-foreground text-center mt-12">
            Last updated: October 2026 · AgenticMyze
          </p>
        </ScrollReveal>
      </div>
    </section>
  </div>
);

export default PrivacyPolicy;
