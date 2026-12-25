import Image from "next/image";
import type { NFTData } from "@/shared/types/global";
import CtaBand from "@/shared/ui/CtaBand";
import Reveal from "@/shared/ui/Reveal";
import "./NftView.scss";


export default function NftView({ nftData }: { nftData: NFTData[] }) {
  return (
      <>
        <div className="wrap page-head rise">
          <h1>NFT collection</h1>
          <p className="lead">The kinds of NFT work the studio takes on.</p>
        </div>
        <ul className="wrap nft-grid">
          { nftData.map((item, i) => {
            const figure = (
                <figure>
                  <div className="art">
                    <Image src={ item.image } alt="" width={ 600 } height={ 600 }
                        sizes="(max-width: 48rem) 100vw, (max-width: 75rem) 50vw, 26rem"
                        loading={ i === 0 ? "eager" : "lazy" }/>
                  </div>
                  <figcaption>{ item.name }</figcaption>
                </figure>
            );

            return <li key={ item._id }>{ i === 0 ? figure : <Reveal>{ figure }</Reveal> }</li>;
          }) }
        </ul>
        <CtaBand/>
      </>
  );
}
