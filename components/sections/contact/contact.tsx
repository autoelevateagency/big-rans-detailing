import type { Dictionary } from "@/data/dictionary";
import { SITE } from "@/data/site";
import { Reveal } from "@/components/reveal/reveal";
import "./contact.css";

type ContactProps = {
  dictionary: Dictionary;
};

export const Contact = ({ dictionary }: ContactProps): React.ReactElement => {
  const { contact } = dictionary;

  return (
    <section id="contact" className="light ct">
      <Reveal variant="left" delay={0}>
        <div className="label">{contact.label}</div>
        <h2>{contact.heading}</h2>
      </Reveal>
      <Reveal variant="right" delay={160}>
        <p>{contact.body}</p>
        <div className="loc">{contact.location}</div>
        <div className="row">
          <a
            className="btn p"
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {contact.primaryCta}
          </a>
          <a
            className="btn s"
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {contact.secondaryCta}
          </a>
        </div>
      </Reveal>
    </section>
  );
};
