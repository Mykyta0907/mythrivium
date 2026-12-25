import Image from "next/image";
import clsx from "clsx";
import type { ServiceData } from "@/shared/types/global";
import CtaBand from "@/shared/ui/CtaBand";
import Reveal from "@/shared/ui/Reveal";
import "./ServicesView.scss";


const art = (group: ServiceData[], eager: boolean) => (
    <ul className="services__art">
      { group.filter((item) => item.type === "image" && item.src).map((item) => (
          <li className="art" key={ item._id }>
            <Image src={ item.src as string } alt="" width={ 600 } height={ 600 }
                sizes="(max-width: 48rem) 50vw, 19rem" loading={ eager ? "eager" : "lazy" }/>
          </li>
      )) }
    </ul>
);

export default function ServicesView({ servicesData }: { servicesData: ServiceData[] }) {
  const groups = [servicesData.slice(0, 4), servicesData.slice(4)];

  return (
      <>
        <div className="wrap page-head rise">
          <h1>Services</h1>
          <p className="lead">From concept and artwork to 3D and animation.</p>
        </div>
        <div className="wrap rows">
          { groups.map((group, i) => (
              <section className={ clsx("row", i % 2 === 1 && "row--flip") } key={ i }>
                <div className="services__text">
                  { group.filter((item) => item.type === "text").map((item) => (
                      <div className="plate" key={ item._id }>
                        <h2>{ item.title }</h2>
                        <ul className="services__list">
                          { item.content?.map((line) => <li key={ line }>{ line.replace(/\s*-\s*$/, "") }</li>) }
                        </ul>
                      </div>
                  )) }
                </div>
                { i === 0 ? art(group, true) : <Reveal>{ art(group, false) }</Reveal> }
              </section>
          )) }
        </div>
        <CtaBand/>
      </>
  );
}
