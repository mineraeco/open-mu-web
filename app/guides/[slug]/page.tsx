import { pageMetadata, privatePageMetadata } from "@/lib/seo";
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
  return (
    <article className="guide-article portal-stack">
      <header className="panel guide-intro">
        <Link href={localizedPath("/guides", language)}>{t("← Todos os guias", "← All guides", "← Todas las guías")}</Link>
        <h1>{guide.title}</h1><p>{guide.summary}</p>
      </header>
      <div className="guide-layout">
        <nav className="panel guide-contents" aria-labelledby="guide-contents-title">
          <h2 id="guide-contents-title">{t("Neste guia", "In this guide", "En esta guía")}</h2>
          <ol>{steps.map(step => <li key={step.id}><a href={`#${step.id}`}>{step.title}</a></li>)}</ol>
          {notes && <a href="#guide-notes">{notes.heading}</a>}
        </nav>
        <div className="portal-stack">
          <ol className="panel guide-steps">
            {steps.map(step => <li className="guide-step" key={step.id} id={step.id}><div><h2>{step.title}</h2><p>{step.text}</p></div></li>)}
          </ol>
          {notes && <section className="panel guide-notes" id="guide-notes">
            <h2>{notes.heading}</h2>
            <ul>{notes.items.map(item => <li key={item}>{item}</li>)}</ul>
          </section>}
          <section className="panel guide-related">
            <h2>{t("Continue lendo", "Keep reading", "Sigue leyendo")}</h2>
            <ul>{guides.filter(article => article.slug !== slug).map(article => <li key={article.slug}><Link href={localizedPath(`/guides/${article.slug}`, language)}>{article.title}</Link></li>)}</ul>
          </section>
        </div>
      </div>
    </article>
  );
}
