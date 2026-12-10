import type { Metadata } from "next";
import { hieroFont } from "@/components/bob4/font";
import { Hero4 } from "@/components/bob4/Hero";
import { AlphabetSection, JohnstonSection, JungleSection, LexiconSection, MidwaySection } from "@/components/bob4/Part1";
import { GuadalcanalSection, IwoJimaSection, NaDeneSection, SaipanSection, TrainingSection } from "@/components/bob4/Part2";
import { AncientSection, KircherSection, RosettaSection, ScriptsSection, YoungSection } from "@/components/bob4/Part3";
import { ChampollionSection, LegacySection, RamsesSection } from "@/components/bob4/Part4";
import { Epilogue4, Footer4, Glossary4, TestSection4 } from "@/components/bob4/Part5";
import { ReadingMemory } from "@/components/ui/ReadingMemory";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { Toc } from "@/components/ui/Toc";
import { TOC_4 } from "@/lib/toc";

export const metadata: Metadata = {
  title: "4-bob: Til to‘sig‘i",
  description:
    "«The Code Book» 4-bobining o‘zbekcha interaktiv bayoni: Midway, navaxo kod so‘zlovchilari, Rozetta toshi, Tomas Yang va Shampolyon iyerogliflarni qanday ochgani.",
};

export default function ChapterFourPage() {
  return (
    <div className={hieroFont.variable}>
      <ReadingProgress />
      <ReadingMemory chapter="4" items={TOC_4} />
      <Hero4 />
      <Toc items={TOC_4} />
      <main className="mx-auto max-w-3xl px-5 pb-10 sm:px-6">
        <MidwaySection />
        <JungleSection />
        <JohnstonSection />
        <LexiconSection />
        <AlphabetSection />
        <TrainingSection />
        <GuadalcanalSection />
        <SaipanSection />
        <NaDeneSection />
        <IwoJimaSection />
        <AncientSection />
        <ScriptsSection />
        <KircherSection />
        <RosettaSection />
        <YoungSection />
        <ChampollionSection />
        <RamsesSection />
        <LegacySection />
        <Epilogue4 />
        <Glossary4 />
        <TestSection4 />
      </main>
      <Footer4 />
    </div>
  );
}
