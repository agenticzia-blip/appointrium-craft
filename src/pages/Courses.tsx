import PageHero from "@/components/PageHero";
import PricingSection from "@/components/PricingSection";

const Courses = () => (
  <div>
    <PageHero title="Quick-Scale, Growth Catalyst" highlight="Scale & Enterprise" subtitle="Compare the full course packages and the done-for-you Enterprise business launch." />
    <PricingSection courses />
  </div>
);

export default Courses;
