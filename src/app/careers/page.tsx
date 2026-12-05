
import CareersHero from "@/components/careers/CareersHero";
import CareersStats from "@/components/careers/CareersStats";
import CareersAbout from "@/components/careers/CareersAbout";
import CareersOpportunities from "@/components/careers/CareersOpportunities";
import CareersBenefits from "@/components/careers/CareersBenefits";
import CareersApplication from "@/components/careers/CareersApplication";

export default function CareersPage() {
  return (
    <main className="career-page overflow-hidden bg-[#0A0D14] text-white">
      <CareersHero />
      <CareersStats />
      <CareersAbout />
      <CareersOpportunities />
      <CareersBenefits />
      <CareersApplication />
    </main>
  );
}
