import Link from 'next/link';
import { GooglePosts } from '@/components/google-posts';
import { site } from '@/lib/site';
import { seo } from '@/lib/seo';
export const metadata = seo(
  'Clinic Updates | Meta Dental, Panaiyur, ECR Chennai',
  'Find updates from Meta Dental in Panaiyur, Chennai, explore dental services and plan your visit to our East Coast Road clinic.',
  '/clinic-updates/',
);
export default function Updates() {
  return (
    <>
      <section className="section">
        <div className="container">
          <p className="eyebrow">Meta Dental &middot; Panaiyur, Chennai</p>
          <h1>Clinic updates from East Coast Road</h1>
          <p>
            Catch up on news from our Panaiyur clinic. For appointment availability, call{' '}
            <a className="text-link" href={site.phoneHref}>
              {site.phone}
            </a>{' '}
            before you travel.
          </p>
          <address>{site.address}</address>
          <div className="button-row">
            <a href={site.maps} className="button secondary">
              Get directions
            </a>
            <Link className="text-link" href="/services/">
              Explore dental treatments
            </Link>
            <Link className="text-link" href="/doctors/">
              Meet our dentists
            </Link>
          </div>
        </div>
      </section>
      <GooglePosts archive />
      <section className="section">
        <div className="container">
          <h2>Planning your first visit?</h2>
          <p>
            Read{' '}
            <Link className="text-link" href="/reviews/">
              patient reviews
            </Link>{' '}
            or{' '}
            <Link className="text-link" href="/book-appointment/">
              request an appointment
            </Link>{' '}
            with Meta Dental.
          </p>
        </div>
      </section>
    </>
  );
}
