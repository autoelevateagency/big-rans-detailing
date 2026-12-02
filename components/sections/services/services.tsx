import type { Dictionary } from "@/data/dictionary";
import { SITE } from "@/data/site";
import { Reveal } from "@/components/reveal/reveal";
import "./services.css";

type ServicesProps = {
  dictionary: Dictionary;
};

export const Services = ({ dictionary }: ServicesProps): React.ReactElement => {
  const { services } = dictionary;

  return (
    <section id="services" className="light sv">
      <div className="sv-head">
        <Reveal variant="fade" delay={0}>
          <div className="label">{services.label}</div>
        </Reveal>
        <Reveal as="h2" variant="up" delay={120}>
          {services.heading}
        </Reveal>
        <Reveal as="p" className="sv-intro" variant="up" delay={240}>
          {services.intro}
        </Reveal>
      </div>

      <ul className="sv-list">
        {services.items.map((item, itemIndex) => (
          <Reveal
            key={item.id}
            as="li"
            className="sv-item"
            variant="up"
            delay={itemIndex * 120}
          >
            <div className="sv-copy">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
            <div className="sv-meta">
              <div className="sv-price">
                {item.priceNote ? (
                  <span className="sv-price-note">{item.priceNote}</span>
                ) : null}
                <strong>{item.price}</strong>
              </div>
              <a
                className="e"
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.enquireLabel}
              </a>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
};
