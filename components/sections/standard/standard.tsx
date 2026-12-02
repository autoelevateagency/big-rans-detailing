import type { Dictionary } from "@/data/dictionary";
import { ImageSlot } from "@/components/image-slot/image-slot";
import { Reveal } from "@/components/reveal/reveal";
import "./standard.css";

type StandardProps = {
  dictionary: Dictionary;
};

export const Standard = ({ dictionary }: StandardProps): React.ReactElement => {
  const { standard } = dictionary;

  return (
    <section className="slate st">
      <Reveal variant="left" delay={0}>
        <div className="label">{standard.label}</div>
        <h2>{standard.heading}</h2>
        <p>{standard.body}</p>
      </Reveal>
      <Reveal className="stack" variant="right" delay={180}>
        <ImageSlot slot="std1" caption={standard.imageCaptions[0]} />
        <ImageSlot slot="std2" caption={standard.imageCaptions[1]} />
      </Reveal>
    </section>
  );
};
