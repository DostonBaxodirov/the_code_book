import { Hero } from "@/components/sections/Hero";
import { Evolution, Prolog } from "@/components/sections/Part1";
import { Cryptography, KeySection, Substitution } from "@/components/sections/Part2";
import { Arabs, Practice } from "@/components/sections/Part3";
import { Renaissance } from "@/components/sections/Part4";
import { Babington } from "@/components/sections/Part5";
import { Epilogue, Footer, Glossary, TestSection } from "@/components/sections/Part6";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { Toc } from "@/components/ui/Toc";

export default function ChapterOnePage() {
  return (
    <>
      <ReadingProgress />
      <Hero />
      <Toc />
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
