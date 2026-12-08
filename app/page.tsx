import Link from "next/link";
import page from "../public/page.json";
import SacredCircuitsCarousel from "./sacred-circuits-carousel";

export default function Home() {
  const jsonUrl = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/${page.footer.json}`;

  return (
    <>
      <main className="grid grid-cols-1 md:grid-cols-3 max-w-7xl mx-auto px-3 py-3 gap-3 text-black">
        <div className="bg-lime-500 rounded p-3">
          <div className="flex justify-between">
            <h1 className="text-3xl mb-3">
              <span>{page.formula.title}</span>
            </h1>
            <span>
              <Link className="underline" href={page.formula.links[0].url}>
                {page.formula.links[0].label}
              </Link>
            </span>
          </div>
          <p className="mb-3">{page.formula.introduction}</p>
          <ol className="my-3 list-decimal list-inside space-y-3">
            {page.formula.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <div className="bg-pink-500 rounded p-3">
          <h1 className="text-3xl mb3">{page.fiveLaws.title}</h1>
          <p>{page.fiveLaws.introduction}</p>
          <ol className="my-3 list-decimal list-inside space-y-3">
            {page.fiveLaws.laws.map((law) => (
              <li key={law.title}>
                <strong>{law.title}</strong>
                <p className="mt-1">{law.explanation}</p>
              </li>
            ))}
          </ol>
          <p>
            Sources:{" "}
            <Link className="underline" href={page.fiveLaws.links[0].url}>
              {page.fiveLaws.links[0].label}
            </Link>{" "}
            and{" "}
            <Link className="underline" href={page.fiveLaws.links[1].url}>
              {page.fiveLaws.links[1].label}
            </Link>
          </p>
        </div>
        <section className="bg-violet-300 rounded p-3">
          <h2 className="text-3xl mb-3">{page.manifestation.title}</h2>
          <p className="mb-3">{page.manifestation.introduction}</p>
          <ol className="my-3 list-decimal list-inside space-y-3">
            {page.manifestation.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <Link className="underline" href={page.manifestation.links[0].url}>
            {page.manifestation.links[0].label}
          </Link>
        </section>
        <div className="bg-emerald-500 rounded p-3">
          <h1 className="text-4xl mb-3 font-serif">{page.motto.title}</h1>
        </div>
        <section className="bg-amber-400 rounded p-3">
          <h2 className="text-3xl mb-3">{page.authenticity.title}</h2>
          {page.authenticity.paragraphs.map((paragraph) => (
            <p className="mb-3" key={paragraph}>
              {paragraph}
            </p>
          ))}
          <Link className="underline" href={page.authenticity.links[0].url}>
            {page.authenticity.links[0].label}
          </Link>
        </section>
        <section className="bg-teal-400 rounded p-3">
          <h2 className="text-3xl mb-3">{page.beliefs.title}</h2>
          {page.beliefs.paragraphs.map((paragraph) => (
            <p className="mb-3" key={paragraph}>
              {paragraph}
            </p>
          ))}
          <Link className="underline" href={page.beliefs.links[0].url}>
            {page.beliefs.links[0].label}
          </Link>
        </section>
        <div className="bg-sky-500 rounded p-3">
          <h1 className="text-3xl mb-3">{page.circuitry.title}</h1>
          {page.circuitry.paragraphs.map((paragraph, index) => (
            <p className={index === 0 ? "mb-3" : undefined} key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
        <div className="bg-orange-500 rounded p-3 md:col-span-2">
          <div className="flex justify-between">
            <h1 className="text-3xl mb-3">{page.circuits.title}</h1>
            <div>
              {page.circuits.links.map((link) => (
                <div key={link.url}>
                  <Link href={link.url}>{link.label}</Link>
                </div>
              ))}
            </div>
          </div>
          <SacredCircuitsCarousel circuits={page.circuits.images} />
        </div>
      </main>
      <footer className="mx-auto flex max-w-7xl flex-wrap gap-4 border-t border-gray-300 px-3 py-4 text-sm text-black">
        <a className="underline" href={page.footer.github}>
          GitHub
        </a>
        <a className="underline" href={jsonUrl}>
          JSON version
        </a>
      </footer>
    </>
  );
}
