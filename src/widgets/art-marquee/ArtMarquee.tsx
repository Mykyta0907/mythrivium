"use client";

import { useState } from "react";
import Image from "next/image";
import "./ArtMarquee.scss";


const MIN_ITEMS = 4;

export default function ArtMarquee({ images }: { images: string[] }) {
  const [paused, setPaused] = useState(false);

  if (!images.length) return null;

  const items = Array.from({ length: Math.max(MIN_ITEMS, images.length) }, (_, i) => images[i % images.length]);

  return (
      <section className={ paused ? "marquee marquee--paused" : "marquee" } aria-label="Studio artwork">
        <div className="marquee__track" aria-hidden="true">
          { [0, 1].map((copy) => (
              <ul className="marquee__copy" key={ copy }>
                { items.map((image, i) => (
                    <li className="art art--wide" key={ i }>
                      <Image src={ image } alt="" width={ 600 } height={ 400 } sizes="(max-width: 48rem) 70vw, 28rem"/>
                    </li>
                )) }
              </ul>
          )) }
        </div>
        <div className="wrap">
          <button type="button" className="button button--ghost marquee__toggle" onClick={ () => setPaused(!paused) }>
            { paused ? "Play animation" : "Pause animation" }
          </button>
        </div>
      </section>
  );
}
