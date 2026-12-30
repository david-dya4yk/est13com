"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useI18n, useCurrentLocale } from "@/locales/client";
import CaseGallery from "./CaseGallery";
import s from "./Cases.module.scss";

type Filter = "all" | "web" | "bot" | "ai" | "brand";

type Project = {
  key: string;
  cats: Exclude<Filter, "all">[];
  tags: ("web" | "brand" | "bot" | "ai" | "design" | "dev")[];
  year: string;
  wide?: boolean;
  play?: boolean;
  ph: string;
  img?: string;
  imgPos?: string;
  logo?: string;
  href?: string;
  gallery?: string[];
  video?: string;
};

const PROJECTS: Project[] = [
  { key: "p1", cats: ["web"], tags: ["web", "design"], year: "2026", wide: true, ph: "project · 2100×900", img: "/assets/cases/miltonroma.jpg", logo: "/assets/cases/miltonroma-logo.png", href: "https://www.miltonroma.com/en/" },
  { key: "p2", cats: ["web"], tags: ["web", "design"], year: "2026", ph: "project · 1600×1000", img: "/assets/cases/fastsauna.jpg", logo: "/assets/cases/fastsauna-logo.png", href: "https://fastsauna.pl/" },
  { key: "p3", cats: ["web", "brand"], tags: ["web", "design"], year: "2026", ph: "project · 1600×1000", img: "/assets/cases/photographer.jpg", imgPos: "center 22%", logo: "/assets/cases/photographer-logo.svg", href: "https://alexabodnar.photography/" },
  { key: "p5", cats: ["web", "brand"], tags: ["web", "design"], year: "2026", ph: "project · 1600×1000", img: "/assets/cases/modofloors.jpg", logo: "/assets/cases/modofloors-logo.svg", href: "https://modofloors.com/" },
  { key: "p14", cats: ["web"], tags: ["web", "design"], year: "2026", ph: "project · 1600×1000", img: "/assets/cases/zirka.jpg", logo: "/assets/cases/zirka-logo.png", href: "https://zirka-developer.com/" },
  { key: "p15", cats: ["web"], tags: ["web", "design"], year: "2026", ph: "project · 1600×1000", img: "/assets/cases/hutir-solonets.jpg", logo: "/assets/cases/hutir-solonets-logo.svg", href: "https://hutirsolonets.com/" },
  { key: "p7", cats: ["brand"], tags: ["brand", "design"], year: "2026", ph: "project · 1600×1000", img: "/assets/cases/hardsmart/1.jpg", logo: "/assets/cases/hardsmart-logo.png", gallery: Array.from({ length: 11 }, (_, i) => i + 1).map((n) => `/assets/cases/hardsmart/${n}.jpg`) },
  { key: "p6", cats: ["bot"], tags: ["bot", "dev"], year: "2026", wide: true, ph: "video · 1920×1080", img: "/assets/cases/est13-bot/poster.jpg", video: "/assets/cases/est13-bot/demo.mp4", logo: "/assets/est13_mark.png", gallery: ["/assets/cases/est13-bot/demo.mp4"] },
  { key: "p8", cats: ["bot"], tags: ["bot", "dev"], year: "2026", wide: true, ph: "video · 1920×1080", img: "/assets/cases/lotus-bot/poster.jpg", video: "/assets/cases/lotus-bot/demo.mp4", gallery: ["/assets/cases/lotus-bot/demo.mp4"] },
  { key: "p9", cats: ["brand"], tags: ["brand", "design"], year: "2026", wide: true, ph: "project · 1920×1066", img: "/assets/cases/american-wheels/1.jpg", gallery: [1, 2, 3].map((n) => `/assets/cases/american-wheels/${n}.jpg`) },
  { key: "p10", cats: ["brand"], tags: ["brand", "design"], year: "2026", ph: "project · 1920×1066", img: "/assets/cases/eterna/1.jpg", gallery: [1, 2, 3].map((n) => `/assets/cases/eterna/${n}.jpg`) },
  { key: "p11", cats: ["brand"], tags: ["brand", "design"], year: "2026", ph: "project · 1920×1066", img: "/assets/cases/barvinok/1.jpg", gallery: [1, 2, 3].map((n) => `/assets/cases/barvinok/${n}.jpg`) },
  { key: "p12", cats: ["brand"], tags: ["brand", "design"], year: "2026", ph: "project · 1920×1066", img: "/assets/cases/butterfly-house/1.jpg", gallery: [1, 2].map((n) => `/assets/cases/butterfly-house/${n}.jpg`) },
  { key: "p13", cats: ["brand"], tags: ["brand", "design"], year: "2026", ph: "project · 1920×1066", img: "/assets/cases/nom/1.jpg", gallery: [1, 2, 3].map((n) => `/assets/cases/nom/${n}.jpg`) },
];

const FILTERS: Filter[] = ["all", "web", "bot", "ai", "brand"];

export default function ProjectGrid() {
  const t = useI18n() as (k: string) => string;
  const locale = useCurrentLocale();
  const base = `/${locale}`;
  const [filter, setFilter] = useState<Filter>("all");
  const [opened, setOpened] = useState<Project | null>(null);

  const visible = PROJECTS.filter(
    (p) => filter === "all" || p.cats.includes(filter as Exclude<Filter, "all">)
  );

  return (
    <>
      <div className="filters">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className={filter === f ? "on" : ""}
            onClick={() => setFilter(f)}
          >
            {t(`cs.f.${f}`)}
          </button>
        ))}
      </div>

      <div className={s.grid}>
        {visible.map((p) => {
          const className = `${s.proj}${p.wide ? ` ${s.wide}` : ""}`;
          const content = (
            <>
              {p.img ? (
                <div className={s.media}>
                  {p.video ? (
                    <video
                      src={p.video}
                      poster={p.img}
                      className={s.mediaVideo}
                      aria-label={t(`cs.${p.key}.t`)}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                  <Image
                    src={p.img}
                    alt={t(`cs.${p.key}.t`)}
                    fill
                    sizes="(max-width: 820px) 100vw, 50vw"
                    className={s.mediaImg}
                    style={p.imgPos ? { objectPosition: p.imgPos } : undefined}
                  />
                  )}
                  {p.logo ? (
                    <span className={s.logoBadge}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.logo} alt="" />
                    </span>
                  ) : null}
                  <span className={`tag ${s.yr}`}>{p.year}</span>
                </div>
              ) : (
                <div
                  className={`${s.media} ph${p.play ? " ph--play" : ""}`}
                  data-ph={p.ph}
                >
                  <span className={`tag ${s.yr}`}>{p.year}</span>
                </div>
              )}
              <div className={s.body}>
                <div className={s.tags}>
                  {p.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {t(`tag.${tag}`)}
                    </span>
                  ))}
                </div>
                <h2>{t(`cs.${p.key}.t`)}</h2>
                <p>{t(`cs.${p.key}.d`)}</p>
                <span className={s.open}>
                  <span>{t(p.video ? "cs.gallery.watch" : p.gallery ? "cs.gallery.open" : "cta.more")}</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
              </div>
            </>
          );

          return p.gallery ? (
            <button
              key={p.key}
              type="button"
              className={className}
              onClick={() => setOpened(p)}
            >
              {content}
            </button>
          ) : (
            <Link
              key={p.key}
              href={p.href ?? `${base}/contacts`}
              target={p.href ? "_blank" : undefined}
              rel={p.href ? "noopener noreferrer" : undefined}
              className={className}
            >
              {content}
            </Link>
          );
        })}
      </div>

      {opened?.gallery ? (
        <CaseGallery
          images={opened.gallery}
          title={t(`cs.${opened.key}.t`)}
          labels={{
            prev: t("cs.gallery.prev"),
            next: t("cs.gallery.next"),
            close: t("cs.gallery.close"),
          }}
          onClose={() => setOpened(null)}
        />
      ) : null}
    </>
  );
}
