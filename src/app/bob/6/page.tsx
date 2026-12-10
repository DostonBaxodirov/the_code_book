import type { Metadata } from "next";
import { Hero6 } from "@/components/bob6/Hero";
import { InfoAgeSection, InvitationSection, PgpSection, ZimmermannSection } from "@/components/bob6/Part1";
import { HybridSection, InternetSection, MunitionsSection } from "@/components/bob6/Part2";
import { CommerceSection, DebateSection, EchelonSection, PrivacySection } from "@/components/bob6/Part3";
import { EscrowSection, FreedomSection, PendulumSection } from "@/components/bob6/Part4";
import { DistanceSection, EndOfWarSection, GoldenAgeSection, PostQuantumSection, QuantumSection } from "@/components/bob6/Part5";
import { ChallengeSection, Epilogue6, Footer6, Glossary6, TestSection6 } from "@/components/bob6/Part6";
import { ReadingMemory } from "@/components/ui/ReadingMemory";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { Toc } from "@/components/ui/Toc";
import { TOC_6 } from "@/lib/toc";

export const metadata: Metadata = {
  title: "6-bob: Ancha yaxshi maxfiylik",
  description:
    "«The Code Book» 6-bobining o‘zbekcha interaktiv bayoni: Fil Zimmermann va PGP, maxfiylik siyosati, Echelon, kalit omonati, kvant kriptografiya va postkvant davri.",
};

export default function ChapterSixPage() {
  return (
    <>
      <ReadingProgress />
      <ReadingMemory chapter="6" items={TOC_6} />
      <Hero6 />
      <Toc items={TOC_6} />
      <main className="mx-auto max-w-3xl px-5 pb-10 sm:px-6">
        <InfoAgeSection />
        <ZimmermannSection />
        <InvitationSection />
        <PgpSection />
        <HybridSection />
        <InternetSection />
        <MunitionsSection />
        <DebateSection />
        <EchelonSection />
        <PrivacySection />
        <CommerceSection />
        <EscrowSection />
        <PendulumSection />
        <FreedomSection />
        <GoldenAgeSection />
        <QuantumSection />
        <DistanceSection />
        <EndOfWarSection />
        <PostQuantumSection />
        <ChallengeSection />
        <Epilogue6 />
        <Glossary6 />
        <TestSection6 />
      </main>
      <Footer6 />
    </>
  );
}
