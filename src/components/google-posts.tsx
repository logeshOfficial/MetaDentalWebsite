'use client';
import { useEffect, useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import originals from '@/data/clinic-news.json';
import { assetPath } from '@/lib/paths';
import Link from 'next/link';
import { site } from '@/lib/site';
import styles from './google-posts.module.css';

type Update = { date: string; text: string; link?: string; image?: string };
export function GooglePosts({ archive = false }: { archive?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [gesture, setGesture] = useState(false);
  const [stepId, restart] = useState(0);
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
    const step =
      el.children.length > 1
        ? el.children[1].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left
        : 0;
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
  const [live, setLive] = useState<Update[]>([]);
  const posts: Update[] = live.length ? live : originals;
  const [expanded, setExpanded] = useState<string | null>(null);
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_STATIC_DEMO === 'true') return;
    const controller = new AbortController();
    fetch('/api/google-posts/', { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data?.posts)) setLive(data.posts.slice(0, 10));
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  useEffect(() => {
    if (paused || gesture || expanded || reduced || posts.length < 2) return;
    const id = setInterval(() => {
      if (!document.hidden) move(1);
    }, 5000);
    return () => clearInterval(id);
  }, [paused, gesture, expanded, reduced, posts.length, stepId]);
  return (
    <section className="section" aria-labelledby="clinic-updates">
      <div className="container">
        <p className="eyebrow">
          {live.length ? 'From our Google Business Profile' : 'From the Meta Dental team'}
        </p>
        <h2 id="clinic-updates">{live.length ? 'Recent Google posts' : 'Clinic news'}</h2>
        <div className={styles.controls}>
          {!archive && (
            <Link href="/gpost/" className="text-link">
              View all updates
            </Link>
          )}
          {posts.length > 1 && !reduced && (
            <button
              type="button"
              onClick={() => {
                setExpanded(null);
                setPaused(!paused && !expanded);
              }}
            >
              {paused || expanded ? 'Play' : 'Pause'}
            </button>
          )}
        </div>
        <div className={styles.frame}>
          {posts.length > 1 &&
            [-1, 1].map((dir) => {
              const Icon = dir < 0 ? ChevronLeft : ChevronRight;
              return (
                <button
                  key={dir}
                  type="button"
                  className={dir < 0 ? styles.previous : styles.next}
                  aria-label={dir < 0 ? 'Previous post' : 'Next post'}
                  onClick={() => {
                    setExpanded(null);
                    restart((n) => n + 1);
                    move(dir);
                  }}
                >
                  <Icon aria-hidden="true" size={26} />
                </button>
              );
            })}
          <div
            className={styles.grid}
            ref={track}
            onFocusCapture={(e) => {
              if (e.target.matches(':focus-visible')) setPaused(true);
            }}
            onTouchStart={() => setGesture(true)}
            onTouchEnd={() => setGesture(false)}
            onTouchCancel={() => setGesture(false)}
          >
            {posts.map((post) => (
              <article className={styles.card} key={post.date + post.text}>
                {post.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={assetPath(post.image)}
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
                  <p className={expanded === post.date + post.text ? styles.full : undefined}>
                    {post.text}
                  </p>
                  {post.text.length > 0 && (
                    <button
                      className={styles.read}
                      aria-expanded={expanded === post.date + post.text}
                      onClick={() => {
                        setExpanded(
                          expanded === post.date + post.text ? null : post.date + post.text,
                        );
                      }}
                    >
                      {expanded === post.date + post.text ? 'Show less' : 'Read full post'}
                    </button>
                  )}
                  <a
                    className="text-link"
                    href={post.link || site.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {post.link ? 'Read on Google' : 'View clinic on Google Maps'}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
