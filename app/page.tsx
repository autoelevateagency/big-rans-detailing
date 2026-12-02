import { Header } from "@/components/header/header";
import { Footer } from "@/components/footer/footer";
import { Hero } from "@/components/sections/hero/hero";
import { Services } from "@/components/sections/services/services";
import { Standard } from "@/components/sections/standard/standard";
import { Restorations } from "@/components/sections/restorations/restorations";
import { Testimonials } from "@/components/sections/testimonials/testimonials";
import { Contact } from "@/components/sections/contact/contact";
import { DEFAULT_LOCALE, getDictionary } from "@/data/dictionary";

export default function HomePage(): React.ReactElement {
  const dictionary = getDictionary(DEFAULT_LOCALE);

  return (
    <>
      <Header />
      <main>
        <Hero dictionary={dictionary} />
        <Services dictionary={dictionary} />
        <Standard dictionary={dictionary} />
        <Restorations dictionary={dictionary} />
        <Testimonials dictionary={dictionary} />
        <Contact dictionary={dictionary} />
      </main>
      <Footer dictionary={dictionary} />
    </>
  );
}
