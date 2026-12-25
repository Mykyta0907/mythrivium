import Image from "next/image";
import clsx from "clsx";
import { aboutUsTxt, ourMissionTxt, ourTeamTxt } from "@/shared/config/constants";
import CtaBand from "@/shared/ui/CtaBand";
import Reveal from "@/shared/ui/Reveal";


const artUrl = "https://res.cloudinary.com/dvcngotdn/image/upload";

const sections = [
  { title: "Our team", text: ourTeamTxt, image: `${ artUrl }/v1770734323/bulldogs_1_a7slll.png` },
  { title: "Our mission", text: ourMissionTxt, image: `${ artUrl }/v1770734387/mentals_1_zoeggv.png` },
];

export default function AboutView() {
  return (
      <>
        <div className="wrap page-head rise">
          <h1>About us</h1>
          <p className="lead">{ aboutUsTxt }</p>
        </div>
        <div className="wrap rows">
          { sections.map((section, i) => {
            const row = (
                <section className={ clsx("row", i % 2 === 0 && "row--flip") }>
                  <div className="art">
                    <Image src={ section.image } alt="" width={ 600 } height={ 600 }
                        sizes="(max-width: 48rem) 100vw, 37.5rem" loading={ i === 0 ? "eager" : "lazy" }/>
                  </div>
                  <div className="plate">
                    <h2>{ section.title }</h2>
                    <p>{ section.text }</p>
                  </div>
                </section>
            );

            return i === 0 ? <div key={ section.title }>{ row }</div> : <Reveal key={ section.title }>{ row }</Reveal>;
          }) }
        </div>
        <CtaBand/>
      </>
  );
}
