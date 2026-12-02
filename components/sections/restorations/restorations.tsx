import type { Dictionary } from "@/data/dictionary";
import { ImageSlot } from "@/components/image-slot/image-slot";
import { Reveal } from "@/components/reveal/reveal";
import "./restorations.css";

type RestorationsProps = {
  dictionary: Dictionary;
};

export const Restorations = ({
  dictionary,
}: RestorationsProps): React.ReactElement => {
  const { restorations } = dictionary;

  return (
    <section id="restorations" className="rs">
      <Reveal variant="fade" delay={0}>
        <div className="label">{restorations.label}</div>
      </Reveal>
      <Reveal as="h2" variant="up" delay={120}>
        {restorations.heading}
        <span>{restorations.headingOutline}</span>
      </Reveal>
      <div className="strip" tabIndex={0} aria-label={restorations.stripAria}>
        {restorations.items.map((item, itemIndex) => (
          <Reveal
            key={item.slot}
            variant="scale"
            delay={160 + itemIndex * 110}
          >
            <ImageSlot slot={item.slot} caption={item.caption} />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
