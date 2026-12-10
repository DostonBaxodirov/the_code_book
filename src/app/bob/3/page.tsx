import type { Metadata } from "next";
import { Hero3 } from "@/components/bob3/Hero";
import { RadioSection, Room40, Zimmermann } from "@/components/bob3/Part1";
import { CipherDiscSection, EnigmaSection, KeysSection, RotorsSection } from "@/components/bob3/Part2";
import { BombeSection, CatalogSection, DayKeySection, RejewskiSection, SchmidtSection } from "@/components/bob3/Part3";
import { BletchleySection, SilenceSection, TuringSection, UltraSection, WarsawSection } from "@/components/bob3/Part4";
import { Epilogue3, Footer3, Glossary3, TestSection3 } from "@/components/bob3/Part5";
import { ReadingMemory } from "@/components/ui/ReadingMemory";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { Toc } from "@/components/ui/Toc";
import { TOC_3 } from "@/lib/toc";

export const metadata: Metadata = {
  title: "3-bob: Maxfiylikning mexanizatsiyasi",
  description:
    "«The Code Book» 3-bobining o‘zbekcha interaktiv bayoni: radio, Tsimmerman telegrammasi, Enigma mashinasi, Reyevski zanjirlari, Bletchli-park va Alan Tyuring.",
};

export default function ChapterThreePage() {
  return (
    <>
      <ReadingProgress />
      <ReadingMemory chapter="3" items={TOC_3} />
      <Hero3 />
      <Toc items={TOC_3} />
      <main className="mx-auto max-w-3xl px-5 pb-10 sm:px-6">
        <RadioSection />
        <Zimmermann />
        <Room40 />
        <CipherDiscSection />
        <EnigmaSection />
        <RotorsSection />
        <KeysSection />
        <SchmidtSection />
        <DayKeySection />
        <RejewskiSection />
        <CatalogSection />
        <BombeSection />
        <WarsawSection />
        <BletchleySection />
        <TuringSection />
        <UltraSection />
        <SilenceSection />
        <Epilogue3 />
        <Glossary3 />
        <TestSection3 />
      </main>
      <Footer3 />
    </>
  );
}
