import Link from "next/link";
import Reveal from "@/shared/ui/Reveal";


export default function CtaBand() {
  return (
      <section className="wrap cta-band">
        <Reveal>
          <div className="cta-band__inner">
            <h2>Commission a collection</h2>
            <Link className="button" href="/contacts">Start a project</Link>
          </div>
        </Reveal>
      </section>
  );
}
