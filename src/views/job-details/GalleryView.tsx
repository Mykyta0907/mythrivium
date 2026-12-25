import Image from "next/image";
import Link from "next/link";
import { gallerySlugs } from "@/shared/config/constants";
import { getSlugName } from "@/shared/lib/getSlugName";
import type { NFTData } from "@/shared/types/global";
import Reveal from "@/shared/ui/Reveal";
import "./GalleryView.scss";


export default function GalleryView({ item, slug }: { item: NFTData; slug: string }) {
  const index = gallerySlugs.indexOf(slug);
  const count = gallerySlugs.length;
  const prev = gallerySlugs[(index - 1 + count) % count];
  const next = gallerySlugs[(index + 1) % count];

  return (
      <div className="wrap gallery">
        <div className="gallery__text rise">
          <Link className="text-link" href="/jobs">Back to work</Link>
          <h1>{ item.name }</h1>
          <p className="lead">{ item.collectionDescription }</p>
          <div className="plate">
            <p>Want a collection of your own?</p>
            <Link className="button" href="/contacts">Commission a collection like this</Link>
          </div>
        </div>
        <ul className="gallery__art">
          { item.images.map((image, i) => {
            const art = (
                <div className="art">
                  <Image src={ image } alt={ `${ item.name } artwork ${ i + 1 }` } width={ 600 } height={ 600 }
                      sizes="(max-width: 48rem) 100vw, (max-width: 75rem) 50vw, 26rem"
                      loading={ i === 0 ? "eager" : "lazy" }/>
                </div>
            );

            return <li key={ image }>{ i < 2 ? art : <Reveal>{ art }</Reveal> }</li>;
          }) }
        </ul>
        { index !== -1 && (
            <nav className="gallery__pager" aria-label="Collections">
              <Link className="button button--ghost" href={ `/jobs/${ prev }` }>← { getSlugName(prev) }</Link>
              <Link className="button button--ghost" href={ `/jobs/${ next }` }>{ getSlugName(next) } →</Link>
            </nav>
        ) }
      </div>
  );
}
