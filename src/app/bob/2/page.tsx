import type { Metadata } from "next";
import { Hero2 } from "@/components/bob2/Hero";
import { Intro, Strength, TelegraphSection, Vigenere } from "@/components/bob2/Part1";
import { Babbage, ColumnsStep, KasiskiStep, Silence, Weakness } from "@/components/bob2/Part2";
import { Literature, Newspapers } from "@/components/bob2/Part3";
import { Beale, BookCipherSection, Mystery } from "@/components/bob2/Part4";
import { Epilogue2, Footer2, Glossary2, TestSection2 } from "@/components/bob2/Part5";
import { ReadingMemory } from "@/components/ui/ReadingMemory";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { Toc } from "@/components/ui/Toc";
import { TOC_2 } from "@/lib/toc";

export const metadata: Metadata = {
  title: "2-bob: Noma’lum shifr buzuvchi",
  description:
    "«The Code Book» 2-bobining o‘zbekcha interaktiv bayoni: Vijener shifri, Bebbij va Kasiski usuli, telegraf, gazetadagi shifrlar va Beyl xazinasi.",
};

export default function ChapterTwoPage() {
  return (
    <>
      <ReadingProgress />
      <ReadingMemory chapter="2" items={TOC_2} />
      <Hero2 />
      <Toc items={TOC_2} />
      <main className="mx-auto max-w-3xl px-5 pb-10 sm:px-6">
        <Intro />
        <Vigenere />
        <Strength />
        <TelegraphSection />
        <Babbage />
        <Weakness />
        <KasiskiStep />
        <ColumnsStep />
        <Silence />
        <Newspapers />
        <Literature />
        <Beale />
        <BookCipherSection />
        <Mystery />
        <Epilogue2 />
        <Glossary2 />
        <TestSection2 />
      </main>
      <Footer2 />
    </>
  );
}
