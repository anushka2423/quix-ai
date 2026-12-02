"use client";

import { useState } from "react";
import "./wall-of-fame.css";

type Entry = {
  name: string;
  score?: number;
  file: string;
  w: number;
  h: number;
};

/* Real Slack posts from certified alumni, highest score first. */
const ENTRIES: Entry[] = [
  { name: "Madhuri M", score: 1000, file: "madhuri-1000", w: 1871, h: 252 },
  {
    name: "Bhushan Veerapaneni",
    score: 955,
    file: "bhushan-955",
    w: 1586,
    h: 163,
  },
  { name: "Darcy Feld", score: 941, file: "darcy-941", w: 1900, h: 164 },
  { name: "Divya Nagpal", score: 926, file: "divya-926", w: 1176, h: 205 },
  {
    name: "Veronica Rechul",
    score: 911,
    file: "veronica-911",
    w: 1752,
    h: 104,
  },
  { name: "Arlene Martinez", score: 911, file: "arlene-911", w: 1136, h: 166 },
  { name: "Sanjay", score: 867, file: "sanjay-867", w: 1290, h: 151 },
  { name: "Deepa Kasineni", score: 852, file: "deepa-852", w: 1907, h: 210 },
  { name: "Sheena Patel", score: 808, file: "sheena-808", w: 1255, h: 211 },
];

type LinkedInPost = {
  name: string;
  subtitle: string;
  badge: string;
  file: string;
  w: number;
  h: number;
  url: string;
};

/* Full LinkedIn posts from alumni, shown after the Slack messages. */
const LI_POSTS: LinkedInPost[] = [
  {
    name: "Pallavi C.",
    subtitle: "Developer – Foundations",
    badge: "Claude Certified",
    file: "li-pallavi-c",
    w: 957,
    h: 1232,
    url: "https://www.linkedin.com/posts/pallavichallagundla00_im-happy-to-share-that-ive-obtained-a-new-share-7526050365021196288-8Eu1",
  },
  {
    name: "Teodor Simeonov, CPA",
    subtitle: "Developer – Foundations",
    badge: "Claude Certified",
    file: "li-teodor-simeonov",
    w: 1140,
    h: 604,
    url: "https://www.linkedin.com/posts/simeonov_claude-certified-developer-foundations-share-7526041912709926913-vlRq",
  },
  {
    name: "Alexander Lee",
    subtitle: "Developer – Foundations",
    badge: "Claude Certified",
    file: "li-alexander-lee",
    w: 840,
    h: 1425,
    url: "https://www.linkedin.com/posts/chef-_claude-agenticai-learninginpublic-share-7525424581093031936-IAZw",
  },
  {
    name: "Bhushan Veerapaneni",
    subtitle: "Developer – Foundations",
    badge: "Claude Certified",
    file: "li-bhushan-veerapaneni",
    w: 945,
    h: 1288,
    url: "https://www.linkedin.com/posts/bhushanveerapaneni_though-not-a-big-fan-of-posting-certifications-share-7525996065049833472-nsUc",
  },
  {
    name: "Pamela Mead",
    subtitle: "Developer – Foundations",
    badge: "Claude Certified",
    file: "li-pamela-mead",
    w: 1036,
    h: 1167,
    url: "https://www.linkedin.com/posts/meadpamela_im-happy-to-share-that-ive-obtained-a-new-ugcPost-7523057099241750528-xGRs",
  },
  {
    name: "Carole Low",
    subtitle: "Agentic AI Certification",
    badge: "Claude Certified",
    file: "li-carole-low",
    w: 1091,
    h: 1120,
    url: "https://www.linkedin.com/posts/carolelow_with-heartfelt-thanks-to-mahesh-yadav-and-ugcPost-7527138635838783488-9ZXQ",
  },
  {
    name: "Suneeta Bindal",
    subtitle: "Developer – Foundations",
    badge: "Claude Certified",
    file: "li-suneeta-bindal",
    w: 896,
    h: 1336,
    url: "https://www.linkedin.com/posts/suneetabindal_anthropic-claude-agenticai-ugcPost-7532910773426171905-qE_X",
  },
];

/* Place each post into the currently shortest of three columns so the
   masonry ends level instead of leaving a gap under the short ones. */
const LI_COLS: LinkedInPost[][] = (() => {
  /* Card height ≈ image (at ~344px wide) + ~150px of badge/name/button, plus the 24px gap. */
  const est = LI_POSTS.map((p) => (344 * p.h) / p.w + 150 + 24);
  const n = LI_POSTS.length;
  let best = Infinity;
  let bestAssign: number[] = [];
  /* Try every way to split the posts into 3 columns; keep the most even one. */
  for (let m = 0; m < 3 ** n; m++) {
    const heights = [0, 0, 0];
    const assign: number[] = [];
    let r = m;
    for (let i = 0; i < n; i++) {
      const c = r % 3;
      r = Math.floor(r / 3);
      assign.push(c);
      heights[c] += est[i];
    }
    const spread = Math.max(...heights) - Math.min(...heights);
    if (spread < best) {
      best = spread;
      bestAssign = assign;
    }
  }
  const cols: LinkedInPost[][] = [[], [], []];
  LI_POSTS.forEach((p, i) => cols[bestAssign[i]].push(p));
  return cols;
})();

const INITIAL = 4;

export default function WallOfFame() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? ENTRIES : ENTRIES.slice(0, INITIAL);
  return (
    <section
      className="section wof"
      id="wall-of-fame"
      aria-labelledby="wof-title"
    >
      <div className="container">
        <div className="wof__head" data-reveal>
          <span className="eyebrow">Wall of fame</span>
          <h2 className="t-h1" id="wof-title">
            Passed, and <span className="wof__accent">proud of it.</span>
          </h2>
          <p className="t-lead wof__intro">
            Real messages our alumni posted right after their Claude
            certification exam.
          </p>
        </div>

        <div className="wof__grid">
          {[0, 1].map((col) => (
            <ul className="wof__col" key={col}>
              {visible
                .filter((_, i) => i % 2 === col)
                .map((e) => (
                  <li className="wof__card" key={e.file}>
                    <div className="wof__top">
                      {e.score ? (
                        <span className="wof__score">
                          {e.score}
                          <small>/1000</small>
                        </span>
                      ) : (
                        <span className="wof__score wof__score--text">
                          Passed
                        </span>
                      )}
                      <span className="wof__badge">
                        <svg
                          viewBox="0 0 24 24"
                          width="16"
                          height="16"
                          aria-hidden="true"
                        >
                          <g
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          >
                            <path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" />
                          </g>
                        </svg>
                        Claude Certified
                      </span>
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="wof__shot"
                      src={`/wall-of-fame/${e.file}.png`}
                      alt={`Slack message from ${e.name}${e.score ? ` reporting a score of ${e.score}` : ""} after passing the Claude certification exam`}
                      width={e.w}
                      height={e.h}
                      loading="lazy"
                    />
                    <div className="wof__who">
                      <strong>{e.name}</strong>
                      <span>Passed · Claude certification</span>
                    </div>
                  </li>
                ))}
            </ul>
          ))}
        </div>

        {showAll && (
          <div className="wof__li">
            {LI_COLS.map((posts, col) => (
              <ul className="wof__licol" key={col}>
                {posts.map((p) => (
                  <li className="wof__card wof__card--li" key={p.file}>
                    <div className="wof__top">
                      <span className="wof__badge">
                        <svg
                          viewBox="0 0 24 24"
                          width="16"
                          height="16"
                          aria-hidden="true"
                        >
                          <g
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          >
                            <path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" />
                          </g>
                        </svg>
                        {p.badge}
                      </span>
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="wof__shot wof__shot--li"
                      src={`/wall-of-fame/${p.file}.png`}
                      alt={`${p.name}'s LinkedIn post: ${p.subtitle}`}
                      width={p.w}
                      height={p.h}
                      loading="lazy"
                    />
                    <div className="wof__lirow">
                      <div className="wof__who">
                        <strong>{p.name}</strong>
                        <span>{p.subtitle}</span>
                      </div>
                      <a
                        className="wof__lilink"
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${p.name}'s post on LinkedIn`}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="18"
                          height="18"
                          aria-hidden="true"
                        >
                          <rect width="24" height="24" rx="4" fill="#fff" />
                          <path
                            fill="#0A66C2"
                            d="M6.9 9.5h2.6V18H6.9V9.5zm1.3-4.2a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM11 9.5h2.5v1.2h.04c.35-.66 1.2-1.4 2.5-1.4 2.7 0 3.2 1.8 3.2 4.1V18h-2.6v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2V18H11V9.5z"
                          />
                        </svg>
                        View on LinkedIn
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        )}

        {ENTRIES.length > INITIAL && (
          <div className="wof__more">
            <button
              type="button"
              className="btn btn--secondary"
              aria-expanded={showAll}
              onClick={() => setShowAll((v) => !v)}
            >
              {showAll ? "Show less" : "Show all"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
