import Link from 'next/link';
import { notFound } from 'next/navigation';
import { guides, guidePath, implantPath, implantsApproved } from '@/data/implant-guides';
import { Breadcrumbs, PageIntro, VisitCard, FAQ, CTA } from '@/components/ui';
import { ExpandableImage } from '@/components/expandable-image';
import { JsonLd } from '@/components/json-ld';
import { assetPath } from '@/lib/paths';
import { absolute } from '@/lib/site';
import { seo } from '@/lib/seo';

export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map((g) => ({ slug: 'dental-implants', topic: g.slug }));
}
type Props = { params: Promise<{ slug: string; topic: string }> };
async function resolveGuide(params: Props['params']) {
  const { slug, topic } = await params;
  const guide = guides.find((g) => g.slug === topic);
  if (slug !== 'dental-implants' || !guide) notFound();
  return guide;
}
export async function generateMetadata({ params }: Props) {
  const g = await resolveGuide(params);
  const meta = seo(g.seoTitle, g.summary, guidePath(g), implantsApproved);
  const images = [{ url: absolute(g.image), alt: g.alt }];
  return {
    ...meta,
    openGraph: { ...meta.openGraph, images },
    twitter: { ...meta.twitter, images },
  };
}
export default async function Guide({ params }: Props) {
  const g = await resolveGuide(params);
  return (
    <>
      <div className="container">
        <Breadcrumbs
          items={[
            { name: 'Treatments', href: '/services/' },
            { name: 'Dental implants', href: implantPath },
            { name: g.name, href: guidePath(g) },
          ]}
        />
      </div>
      <PageIntro
        eyebrow="Dental implants · Panaiyur, ECR, Chennai"
        title={g.title}
        description={g.summary}
      />
      <section className="section">
        <div className="container article-layout">
          <article className="prose">
            <figure className="clinical-care-image">
              <ExpandableImage
                src={assetPath(g.image)}
                alt={g.alt}
                label={g.name}
                sizes="(max-width: 900px) 100vw, 760px"
                aspectRatio={g.ratio}
              />
              <figcaption>{g.caption}</figcaption>
            </figure>
            {g.sections.map(([title, body]) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{body}</p>
              </section>
            ))}
            <h2>Questions patients ask</h2>
            <FAQ items={g.questions} />
            <h2>Plan your visit to Panaiyur</h2>
            <p>
              For an implant assessment at{' '}
              <Link href="/locations/panaiyur/">META DENTAL on East Coast Road, Chennai</Link>,
              bring any recent dental imaging and a list of medicines you take. Ask about
              alternatives, surgical risks, healing and follow-up before deciding.
            </p>
            <p>
              <Link href="/book-appointment/">Book a dental consultation</Link>
            </p>
            <h2>Explore related treatments</h2>
            <ul>
              <li>
                <Link href={implantPath}>Dental implants in Panaiyur</Link>
              </li>
              {guides
                .filter((other) => other.slug !== g.slug)
                .map((other) => (
                  <li key={other.slug}>
                    <Link href={guidePath(other)}>{other.title}</Link>
                  </li>
                ))}
              <li>
                <Link href={g.related}>{g.relatedName}</Link>
              </li>
            </ul>
            <p>
              Further reading from{' '}
              <a href="https://www.leedsth.nhs.uk/patients/resources/dental-implants/">
                Leeds Teaching Hospitals on dental implants
              </a>
              .
            </p>
          </article>
          <VisitCard />
        </div>
      </section>
      <CTA />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'MedicalWebPage',
          name: g.title,
          url: absolute(guidePath(g)),
          description: g.summary,
          about: { '@id': absolute(implantPath + '#service') },
          publisher: { '@id': absolute('/#clinic') },
          primaryImageOfPage: {
            '@type': 'ImageObject',
            contentUrl: absolute(g.image),
            caption: g.caption,
          },
        }}
      />
    </>
  );
}
