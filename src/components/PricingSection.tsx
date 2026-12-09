import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import { CheckCircle, Crown, ArrowRight } from "lucide-react";
import { pricingPlans, getPlanFeatures } from "@/data/pricingPlans";

const enterpriseConsultationUrl = `https://wa.me/923078462895?text=${encodeURIComponent("Hi AgenticMyze, I would like to discuss the Enterprise package and arrange a 1-on-1 Zoom call with the business owner.")}`;

const PricingSection = ({ courses = false }: { courses?: boolean }) => (
  <section className="section-padding text-center">
    <div className="container-narrow">
      <ScrollReveal>
         <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
          {courses ? "Choose Your" : "Courses"} <span className="serif-italic text-gradient">{courses ? "Program" : "Pricing."}</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-12">
          One client-acquisition program, from recorded learning to a done-for-you business launch.
        </p>
        <Button asChild variant="hero-outline" className="mb-12"><Link to="/course-roadmap">Course Contents & 60-Day Roadmap <ArrowRight className="w-4 h-4 ml-2" /></Link></Button>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {pricingPlans.map((plan, i) => (
          <ScrollReveal key={plan.name} delay={i * 120}>
            <div
              id={plan.slug}
              className={`glass rounded-lg p-6 text-left relative h-full flex flex-col scroll-mt-24 ${
                plan.recommended ? "border border-foreground/20" : "border border-border"
              }`}
            >
              {plan.recommended && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-foreground text-primary-foreground text-xs font-display font-semibold px-4 py-1 rounded-full flex items-center gap-1.5">
                  <Crown className="w-3.5 h-3.5" />
                  Recommended
                </div>
              )}
              <plan.icon className="w-10 h-10 mb-5 opacity-50" strokeWidth={1.5} />
              <h3 className="font-display font-bold text-xl mb-1">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-3xl font-display font-bold">PKR {plan.price}</span>
                <span className="text-sm text-muted-foreground ml-2">one-time</span>
              </div>
              <div className="flex flex-col gap-3 mb-8 flex-1">
                {getPlanFeatures(plan).map((f, j) => (
                  <div key={j} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 shrink-0 mt-0.5 opacity-60" />
                    <span className="text-sm text-muted-foreground">{f}</span>
                  </div>
                ))}
              </div>
              <Button asChild variant={plan.recommended ? "hero" : "hero-outline"} className="w-full">
                {plan.slug === "enterprise" ? (
                  <a href={enterpriseConsultationUrl} target="_blank" rel="noopener noreferrer">Request Enterprise Zoom Call</a>
                ) : (
                  <Link to={`/payment?plan=${plan.slug}`}>Choose {plan.name}</Link>
                )}
              </Button>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={300}>
        <div className="glass-strong rounded-2xl p-8 mt-12 glow max-w-2xl mx-auto text-center">
          <p className="text-xl font-display font-semibold mb-2">From Business Pain Points to Paying Clients</p>
          <p className="text-muted-foreground">
            Quick-Scale includes 20 recorded lectures. Growth Catalyst guarantees 1 client in 60 days; Scale guarantees 2 clients in 60 days. Enterprise is a separate, done-for-you business launch for eligible operators, with 5 clients guaranteed and a direct owner Zoom call.
          </p>
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default PricingSection;
