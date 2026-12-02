import type { Dictionary } from "@/data/dictionary";
import { ImageSlot } from "@/components/image-slot/image-slot";
import "./hero.css";

type HeroProps = {
  dictionary: Dictionary;
};

export const Hero = ({ dictionary }: HeroProps): React.ReactElement => {
  const { hero } = dictionary;

  return (
    <section id="home">
      <ImageSlot slot="hero" caption={hero.imageCaption} priority />
      <div className="in">
        <h1 className="hl">
          {hero.headline} <em>{hero.headlineEm}</em>
        </h1>
        <p className="hl delay-2">{hero.subcopy}</p>
        <div className="row hl delay-3">
          <a className="btn p" href="#contact">
            {hero.primaryCta}
          </a>
          <a className="btn s" href="#services">
            {hero.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
};
