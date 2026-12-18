import { notFound } from "next/navigation";
import { dict, isLang } from "@/lib/content";
import { InkDefs, Intro } from "@/components/Art";
import { Cursor } from "@/components/Cursor";
import { Navigation } from "@/components/Navigation";
import { Scene } from "@/components/Scene";
import { About, Contact, Education, Experience, Footer, Hero, Projects, Stack } from "@/components/Sections";

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <>
      <a href="#conteudo" className="skip">{dict[lang].skip}</a>
      <InkDefs />
      <Intro />
      <Navigation lang={lang} />
      <main id="conteudo" tabIndex={-1}>
        <Hero lang={lang} />
        <About lang={lang} />
        <Stack lang={lang} />
        <Projects lang={lang} />
        <Experience lang={lang} />
        <Education lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
      <Scene />
      <Cursor />
    </>
  );
}
