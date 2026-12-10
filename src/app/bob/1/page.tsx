import { Hero } from "@/components/bob1/Hero";
import { Evolution, Prolog } from "@/components/bob1/Part1";
import { Cryptography, KeySection, Substitution } from "@/components/bob1/Part2";
import { Arabs, Practice } from "@/components/bob1/Part3";
import { Renaissance } from "@/components/bob1/Part4";
import { Babington } from "@/components/bob1/Part5";
import { Epilogue, Footer, Glossary, TestSection } from "@/components/bob1/Part6";
import { ReadingMemory } from "@/components/ui/ReadingMemory";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { Toc } from "@/components/ui/Toc";
import { TOC_1 } from "@/lib/toc";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "1-bob: Shotlandiya qirolichasi Meri shifri",
  description:
    "«The Code Book» 1-bobining o‘zbekcha interaktiv bayoni: steganografiya, Sezar shifri, al-Kindiy va chastotalar tahlili, Babington fitnasi.",
};

export default function ChapterOnePage() {
  return (
    <>
      <ReadingProgress />
      <ReadingMemory chapter="1" items={TOC_1} />
      <Hero />
      <Toc items={TOC_1} />
      <main className="mx-auto max-w-3xl px-5 pb-10 sm:px-6">
        <Prolog />
        <Evolution />
        <Cryptography />
        <Substitution />
        <KeySection />
        <Arabs />
        <Practice />
        <Renaissance />
        <Babington />
        <Epilogue />
        <Glossary />
        <TestSection />
      </main>
      <Footer />
    </>
  );
}
