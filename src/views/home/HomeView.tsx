import Image from "next/image";
import Link from "next/link";
import type { HomeData } from "@/shared/types/global";
import CtaBand from "@/shared/ui/CtaBand";
import ArtMarquee from "@/widgets/art-marquee/ArtMarquee";
import "./HomeView.scss";


export default function HomeView({ dataHome }: { dataHome: HomeData[] }) {
  const hero = dataHome[0];

  return (
      <>
        <section className="wrap hero">
          <div className="hero__text rise">
            <h1>NFT collections, made end to end.</h1>
            <p className="lead">We are a studio that develops and creates digital art.</p>
            <div className="hero__actions">
              <Link className="button" href="/contacts">Start a project</Link>
              <Link className="button button--ghost" href="/jobs">View work</Link>
            </div>
          </div>
          <div className="art art--wide rise">
            <Image src={ hero.image } alt="Artwork by Mythrivium" width={ 990 } height={ 660 }
                sizes="(max-width: 75rem) 100vw, 46rem" loading="eager" fetchPriority="high"/>
          </div>
        </section>
        <ArtMarquee images={ dataHome.map((item) => item.image) }/>
        <CtaBand/>
      </>
  );
}
