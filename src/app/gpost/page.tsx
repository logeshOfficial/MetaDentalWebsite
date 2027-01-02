import { GooglePosts } from '@/components/google-posts';
import { interfaceCopy } from '@/config/copy';
const copy = interfaceCopy.app_blog_page;
import Link from 'next/link';
import { articles } from '@/data/articles';
import { Breadcrumbs, CTA } from '@/components/ui';
import { BlogCards } from '@/components/showcase';
import { seo } from '@/lib/seo';
const published = articles.filter((a) => a.status === 'published' && a.reviewer && a.reviewedAt);
export const metadata = seo(
  'Clinic updates and dental guides | Meta Dental, Panaiyur',
  'Read news from Meta Dental on East Coast Road in Panaiyur, Chennai, and explore our dental guides.',
  '/gpost/',
);
export default function Page() {
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ name: 'Google Posts', href: '/gpost/' }]} />
        <p className="eyebrow">Meta Dental &middot; Panaiyur, Chennai</p>
        <h1>Clinic updates and dental guides</h1>
      </div>
      <GooglePosts archive />
      <section className="section">
        <div className="container">
          <h2>Dental guides</h2>
          {articles.length ? (
            <>
              <BlogCards articles={published.length ? published : articles} />
              {!published.length && <p className="blog-draft-notice">Articles are in review - full guides coming soon.</p>}
            </>
          ) : (
            <div className="narrow prose">
              <p>{copy['our_treatment_pages_explain_what_to']}</p>
              <Link className="button" href="/services/">
                {copy['explore_treatment_information']}
              </Link>
            </div>
          )}
        </div>
      </section>
      <CTA />
    </>
  );
}
