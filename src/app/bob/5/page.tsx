import type { Metadata } from "next";
import { Hero5 } from "@/components/bob5/Hero";
import { BinarySection, ColossusSection, ComputersSection, KeyDistributionSection } from "@/components/bob5/Part1";
import { AsymmetricSection, DiffieSection, HellmanSection, PadlockSection } from "@/components/bob5/Part2";
import { ModularSection, OneWaySection, TrapdoorSection } from "@/components/bob5/Part3";
import { GardnerSection, PrimesSection, RsaInsideSection, RsaStorySection } from "@/components/bob5/Part4";
import { CocksSection, EllisSection, RecognitionSection, WilliamsonSection } from "@/components/bob5/Part5";
import { Epilogue5, Footer5, Glossary5, TestSection5 } from "@/components/bob5/Part6";
import { ReadingMemory } from "@/components/ui/ReadingMemory";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { Toc } from "@/components/ui/Toc";
import { TOC_5 } from "@/lib/toc";

export const metadata: Metadata = {
  title: "5-bob: Alisa va Bob ommaga chiqadi",
  description:
    "«The Code Book» 5-bobining o‘zbekcha interaktiv bayoni: Colossus, kompyuter shifrlari, kalit taqsimlash muammosi, Diffi va Hellman, ochiq kalit, RSA va GCHQ ning maxfiy tarixi.",
};

export default function ChapterFivePage() {
  return (
    <>
      <ReadingProgress />
      <ReadingMemory chapter="5" items={TOC_5} />
      <Hero5 />
      <Toc items={TOC_5} />
      <main className="mx-auto max-w-3xl px-5 pb-10 sm:px-6">
        <ColossusSection />
        <BinarySection />
        <ComputersSection />
        <KeyDistributionSection />
        <DiffieSection />
        <HellmanSection />
        <PadlockSection />
        <AsymmetricSection />
        <OneWaySection />
        <ModularSection />
        <TrapdoorSection />
        <RsaStorySection />
        <PrimesSection />
        <RsaInsideSection />
        <GardnerSection />
        <EllisSection />
        <CocksSection />
        <WilliamsonSection />
        <RecognitionSection />
        <Epilogue5 />
        <Glossary5 />
        <TestSection5 />
      </main>
      <Footer5 />
    </>
  );
}
