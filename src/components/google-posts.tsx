'use client';
import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { site } from '@/lib/site';
import styles from './google-posts.module.css';

type Update = { date: string; text: string; link?: string; image?: string };
export function GooglePosts({ archive = false }: { archive?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  function move(dir: number) {
    const el = track.current;
    if (!el || !el.firstElementChild) return;
    const step = el.firstElementChild.getBoundingClientRect().width + 24;
    const max = el.scrollWidth - el.clientWidth;
    const left =
      dir > 0 && el.scrollLeft >= max - 2
        ? 0
        : dir < 0 && el.scrollLeft <= 2
          ? max
          : el.scrollLeft + dir * step;
    el.scrollTo({
      left,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }
  const [posts, setPosts] = useState<Update[]>([]);
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_STATIC_DEMO === 'true') return;
    const controller = new AbortController();
    fetch('/api/google-posts/', { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data?.posts)) setPosts(data.posts);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  useEffect(() => {
    if (paused || hover || reduced || posts.length < 2) return;
    const id = setInterval(() => {
      if (!document.hidden) move(1);
    }, 6500);
    return () => clearInterval(id);
  }, [paused, hover, reduced, posts.length]);
  if (!posts.length)
    return archive ? (
      <div className="container">
        <a className="text-link" href={site.maps}>
          View updates on Google Maps
        </a>
      </div>
    ) : null;
  return (
    <section className="section" aria-labelledby="clinic-updates">
      <div className="container">
        <p className="eyebrow">From our Google Business Profile</p>
        <h2 id="clinic-updates">{archive ? 'Recent Google posts' : 'Clinic updates'}</h2>
        <div className={styles.controls}>
          {!archive && (
            <Link href="/clinic-updates/" className="text-link">
              View all updates
            </Link>
          )}
          {posts.length > 1 && (
            <>
              <button
                onClick={() => {
                  setPaused(true);
                  move(-1);
                }}
              >
                Previous
              </button>
              {!reduced && (
                <button onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button>
              )}
              <button
                onClick={() => {
                  setPaused(true);
                  move(1);
                }}
              >
                Next
              </button>
            </>
          )}
        </div>
        <div
          className={styles.grid}
          ref={track}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onFocusCapture={() => setPaused(true)}
          onTouchStart={() => setPaused(true)}
        >
          {posts.map((post) => (
            <article className={styles.card} key={post.date + post.text}>
              {post.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={post.image}
                  loading="lazy"
                  alt=""
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.hidden = true;
                  }}
                />
              )}
              <div>
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    timeZone: 'Asia/Kolkata',
                  })}
                </time>
                <p>{post.text}</p>
                <a
                  className="text-link"
                  href={post.link || site.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {post.link ? 'Read on Google' : 'View clinic on Google Maps'} ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
