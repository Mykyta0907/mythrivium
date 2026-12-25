import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import type { JobData } from "@/shared/types/global";
import CtaBand from "@/shared/ui/CtaBand";
import Reveal from "@/shared/ui/Reveal";


export default function JobsView({ jobsData }: { jobsData: JobData[] }) {
  return (
      <>
        <div className="wrap page-head rise">
          <h1>Work</h1>
          <p className="lead">NFT collections made by the Mythrivium studio.</p>
        </div>
        <div className="wrap rows">
          { jobsData.map((item, i) => {
            const row = (
                <article className={ clsx("row", i % 2 === 1 && "row--flip") }>
                  <div className="art">
                    <Image src={ item.image } alt={ `${ item.name } collection artwork` } width={ 600 }
                        height={ 600 } sizes="(max-width: 48rem) 100vw, 37.5rem"
                        loading={ i === 0 ? "eager" : "lazy" }/>
                  </div>
                  <div className="plate">
                    <h2>{ item.name }</h2>
                    <p>{ item.description }</p>
                    <Link className="text-link" href={ `/jobs/${ item.reference }` }>
                      View collection
                    </Link>
                  </div>
                </article>
            );

            return i === 0 ? <div key={ item.id }>{ row }</div> : <Reveal key={ item.id }>{ row }</Reveal>;
          }) }
        </div>
        <CtaBand/>
      </>
  );
}
