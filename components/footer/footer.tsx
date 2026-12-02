import type { Dictionary } from "@/data/dictionary";
import { SITE } from "@/data/site";
import { Reveal } from "@/components/reveal/reveal";
import "./footer.css";

type FooterProps = {
  dictionary: Dictionary;
};

export const Footer = ({ dictionary }: FooterProps): React.ReactElement => {
  const { brand, footer } = dictionary;

  return (
    <footer className="site-footer">
      <Reveal variant="up" delay={0}>
        <a className="logo" href="#home">
          {brand.name}
        </a>
        <p className="tagline">{brand.tagline}</p>
      </Reveal>
      <Reveal variant="up" delay={100}>
        <h4>{footer.servicesHeading}</h4>
        <ul>
          {footer.servicesLinks.map((link) => (
            <li key={`${link.href}-${link.label}`}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal variant="up" delay={180}>
        <h4>{footer.findUsHeading}</h4>
        <ul>
          <li>{footer.location}</li>
          <li>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
              {footer.instagramHandle}
            </a>
          </li>
          <li>
            <a href="#contact">{footer.enquire}</a>
          </li>
        </ul>
      </Reveal>
      <Reveal className="copyright" variant="fade" delay={260}>
        {footer.copyright}
      </Reveal>
    </footer>
  );
};
