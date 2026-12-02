"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/data/dictionary";
import { Reveal } from "@/components/reveal/reveal";
import "./testimonials.css";

type TestimonialsProps = {
  dictionary: Dictionary;
};

const AUTO_MS = 6000;

export const Testimonials = ({
  dictionary,
}: TestimonialsProps): React.ReactElement => {
  const { testimonials } = dictionary;
  const total = testimonials.items.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const active = testimonials.items[index];

  const goTo = (next: number): void => {
    setIndex((next + total) % total);
    setProgressKey((key) => key + 1);
  };

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduced || total <= 1) {
      return;
    }

    const timer = window.setTimeout(() => {
      goTo(index + 1);
    }, AUTO_MS);

    return () => window.clearTimeout(timer);
  }, [index, paused, total]);

  return (
    <section id="testimonials" className="tm">
      <div className="tm-head">
        <Reveal variant="fade" delay={0}>
          <div className="label">{testimonials.label}</div>
        </Reveal>
        <Reveal as="h2" variant="up" delay={140}>
          {testimonials.heading} <span>{testimonials.headingAccent}</span>
        </Reveal>
      </div>

      <Reveal variant="up" delay={260}>
      <div
        className={`tm-carousel${paused ? "" : " is-playing"}`}
        role="region"
        aria-roledescription="carousel"
        aria-label={testimonials.carouselAria}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setPaused(false);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            goTo(index - 1);
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            goTo(index + 1);
          }
        }}
      >
        <div className="tm-stage">
          {testimonials.items.map((item, itemIndex) => (
            <article
              key={item.id}
              className={`tm-slide${itemIndex === index ? " is-active" : ""}`}
              aria-hidden={itemIndex !== index}
              aria-roledescription="slide"
              aria-label={`${itemIndex + 1} / ${total}`}
            >
              <div className="tm-quote-mark" aria-hidden="true">
                “
              </div>
              <blockquote className="tm-quote">{item.quote}</blockquote>
            </article>
          ))}
        </div>

        <div className="tm-footer">
          <div className="tm-author" key={active.id}>
            <div className="tm-name">{active.name}</div>
            <div className="tm-detail">{active.detail}</div>
          </div>

          <div className="tm-controls">
            <button
              type="button"
              className="tm-nav"
              aria-label={testimonials.prevAria}
              onClick={() => goTo(index - 1)}
            >
              ←
            </button>
            <div className="tm-dots" role="tablist" aria-label={testimonials.carouselAria}>
              {testimonials.items.map((dot, dotIndex) => (
                <button
                  key={dot.id}
                  type="button"
                  role="tab"
                  className={`tm-dot${dotIndex === index ? " is-active" : ""}`}
                  aria-label={`${dotIndex + 1} / ${total}`}
                  aria-selected={dotIndex === index}
                  onClick={() => goTo(dotIndex)}
                />
              ))}
            </div>
            <button
              type="button"
              className="tm-nav"
              aria-label={testimonials.nextAria}
              onClick={() => goTo(index + 1)}
            >
              →
            </button>
          </div>
        </div>

        <div className="tm-progress" aria-hidden="true">
          <span key={progressKey} />
        </div>
      </div>
      </Reveal>
    </section>
  );
};
