import { pageMetadata, privatePageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { copy, localizedPath } from "@/lib/language";
import { getLanguage } from "@/lib/serverLanguage";
import { guideArticles } from "../articles";
import { fieldNotes } from "../fieldNotes";

type GuideProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: GuideProps) {
  const [language, { slug }] = await Promise.all([getLanguage(), params]);
  const guide = guideArticles(language).find(article => article.slug === slug);
  return guide ? pageMetadata(`/guides/${slug}`, language, guide.title, guide.summary) : privatePageMetadata;
}

export default async function GuidePage({ params }: GuideProps) {
  const [language, { slug }] = await Promise.all([getLanguage(), params]);
  const t = (pt: string, en: string, es: string) => copy(language, pt, en, es);
  const guides = guideArticles(language);
  const guide = guides.find(article => article.slug === slug);
  if (!guide) notFound();
  const notes = fieldNotes(language, slug);
  const steps = guide.steps.map(([title, text], index) => ({ id: `passo-${index + 1}`, title, text }));
  const [cover, ...gallery] = guide.images;
  const related = guides.filter(article => article.slug !== slug && article.category === guide.category).slice(0, 3);
  return (
    <article className="guide-article">
      <header className={cover ? "guide-hero has-cover" : "guide-hero"}>
        {cover && <Image className="guide-hero-art" src={cover} alt="" fill priority sizes="100vw" />}
        <div className="guide-hero-copy">
          <Link href={localizedPath("/guides", language)}>{t("← Todos os guias", "← All guides", "← Todas las guías")}</Link>
          <h1>{guide.title}</h1>
          <p>{guide.summary}</p>
        </div>
      </header>
      <div className="guide-layout">
        <nav className="guide-contents" aria-labelledby="guide-contents-title">
          <h2 id="guide-contents-title">{t("Neste guia", "In this guide", "En esta guía")}</h2>
          <ol>{steps.map(step => <li key={step.id}><a href={`#${step.id}`}>{step.title}</a></li>)}</ol>
          {notes && <a href="#guide-notes">{notes.heading}</a>}
        </nav>
        <div className="guide-body">
          <ol className="guide-steps">
            {steps.map((step, index) => <li className="guide-step" key={step.id} id={step.id}>
              <div>
                <h2>{step.title}</h2>
                <p>{step.text}</p>
                {gallery[index] && <figure className="guide-shot"><Image src={gallery[index]} alt={`${guide.title}: ${step.title}`} width={1280} height={720} sizes="(max-width: 52rem) 100vw, 46rem" /></figure>}
              </div>
            </li>)}
          </ol>
          {notes && <section className="guide-notes" id="guide-notes">
            <h2>{notes.heading}</h2>
            <ul>{notes.items.map(item => <li key={item}>{item}</li>)}</ul>
          </section>}
          <section className="guide-related">
            <h2>{t("Continue lendo", "Keep reading", "Sigue leyendo")}</h2>
            <ul className="guide-cards compact">{(related.length ? related : guides.filter(article => article.slug !== slug).slice(0, 3)).map(article => <li key={article.slug}>
              <Link href={localizedPath(`/guides/${article.slug}`, language)}>
                {article.images[0] && <Image src={article.images[0]} alt="" width={640} height={360} sizes="16rem" />}
                <h3>{article.title}</h3><p>{article.summary}</p>
              </Link>
            </li>)}</ul>
          </section>
        </div>
      </div>
    </article>
  );
}
